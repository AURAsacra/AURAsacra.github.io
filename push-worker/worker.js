// Aura Sacra Free Web Push Server (Cloudflare Worker + Cron + KV)
// Zero external dependencies: uses native Web Crypto API for VAPID (ES256) & RFC 8291 (aes128gcm).

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

const MONASTIC_SLOTS = {
  monastic: [
    { hour: 6, minute: 0, id: 'lauds', titleIt: '🌅 Lodi Mattutine (06:00)', titleEn: '🌅 Morning Lauds (06:00)', bodyIt: 'Preghiera dell’Aurora • Salmo 63', bodyEn: 'Dawn Praise • Psalm 63', url: './index.html?tab=bible&book=ps&chapter=63' },
    { hour: 9, minute: 0, id: 'terce', titleIt: '🕊️ Ora Terza (09:00)', titleEn: '🕊️ Terce (09:00)', bodyIt: 'Invocazione allo Spirito Santo', bodyEn: 'Invocation of the Holy Spirit', url: './index.html?tab=bible&book=john&chapter=14' },
    { hour: 12, minute: 0, id: 'sext', titleIt: '☀️ Sesta e Angelus (12:00)', titleEn: '☀️ Sext & Angelus (12:00)', bodyIt: 'Preghiera di Mezzogiorno • Salmo 91', bodyEn: 'Midday Prayer • Psalm 91', url: './index.html?tab=bible&book=ps&chapter=91' },
    { hour: 15, minute: 0, id: 'none', titleIt: '✝️ Ora Nona (15:00)', titleEn: '✝️ None (15:00)', bodyIt: 'Ora della Misericordia Divina', bodyEn: 'Hour of Divine Mercy', url: './index.html?tab=bible&book=john&chapter=19' },
    { hour: 18, minute: 0, id: 'vespers', titleIt: '🕯️ Vespri (18:00)', titleEn: '🕯️ Vespers (18:00)', bodyIt: 'Preghiera della Sera • Magnificat', bodyEn: 'Evening Prayer • Magnificat', url: './index.html?tab=bible&book=luke&chapter=1' },
    { hour: 21, minute: 0, id: 'compline', titleIt: '🌙 Compieta (21:00)', titleEn: '🌙 Compline (21:00)', bodyIt: 'Esame di coscienza e riposo in Cristo', bodyEn: 'Night Examen & Rest in Christ', url: './index.html?tab=evening' }
  ],
  simple: [
    { hour: 7, minute: 30, id: 'morning', titleIt: '🌅 Preghiera del Mattino (07:30)', titleEn: '🌅 Morning Prayer (07:30)', bodyIt: 'Offerta della giornata al Signore', bodyEn: 'Offering the day to the Lord', url: './index.html?tab=bible&book=ps&chapter=23' },
    { hour: 12, minute: 0, id: 'midday', titleIt: '☀️ Angelus di Mezzogiorno (12:00)', titleEn: '☀️ Midday Angelus (12:00)', bodyIt: 'Pausa sacra nel cuore del giorno', bodyEn: 'Sacred pause in midday', url: './index.html?tab=bible&book=luke&chapter=1' },
    { hour: 21, minute: 0, id: 'evening', titleIt: '🌙 Preghiera della Sera (21:00)', titleEn: '🌙 Evening Prayer (21:00)', bodyIt: 'Ringraziamento e pace della notte', bodyEn: 'Thanksgiving & night peace', url: './index.html?tab=evening' }
  ]
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS }
  });
}

function b64UrlEncode(buf) {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let str = '';
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64UrlDecode(str) {
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  const b64 = (str + pad).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function concatBytes(...arrays) {
  const total = arrays.reduce((sum, a) => sum + a.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const arr of arrays) {
    out.set(arr, offset);
    offset += arr.length;
  }
  return out;
}

async function hkdf(salt, ikm, info, length) {
  const key = await crypto.subtle.importKey('raw', ikm, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const prk = new Uint8Array(await crypto.subtle.sign('HMAC', key, salt.length ? salt : new Uint8Array(32)));
  // Note: standard HKDF-Extract is HMAC(salt, ikm)
  const extractKey = await crypto.subtle.importKey('raw', salt.length ? salt : new Uint8Array(32), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const realPrk = new Uint8Array(await crypto.subtle.sign('HMAC', extractKey, ikm));
  const expandKey = await crypto.subtle.importKey('raw', realPrk, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const okm = new Uint8Array(await crypto.subtle.sign('HMAC', expandKey, concatBytes(info, new Uint8Array([1]))));
  return okm.slice(0, length);
}

async function createVapidJwt(audience, subject, publicKeyB64, privateKeyB64) {
  const pubBytes = b64UrlDecode(publicKeyB64); // 65 bytes uncompressed: 0x04 || x(32) || y(32)
  const x = b64UrlEncode(pubBytes.slice(1, 33));
  const y = b64UrlEncode(pubBytes.slice(33, 65));
  const jwk = { kty: 'EC', crv: 'P-256', x, y, d: privateKeyB64 };
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);

  const header = b64UrlEncode(new TextEncoder().encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const payload = b64UrlEncode(new TextEncoder().encode(JSON.stringify({ aud: audience, exp, sub: subject })));
  const unsigned = `${header}.${payload}`;
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(unsigned));
  return `${unsigned}.${b64UrlEncode(sig)}`;
}

async function encryptWebPushPayload(subscription, payloadObj) {
  const plaintext = new TextEncoder().encode(JSON.stringify(payloadObj));
  const clientPublic = b64UrlDecode(subscription.keys.p256dh);
  const authSecret = b64UrlDecode(subscription.keys.auth);

  const serverKeys = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const serverPublicRaw = new Uint8Array(await crypto.subtle.exportKey('raw', serverKeys.publicKey));
  const clientPubKey = await crypto.subtle.importKey('raw', clientPublic, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const sharedSecret = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: clientPubKey }, serverKeys.privateKey, 256));

  const keyInfo = concatBytes(new TextEncoder().encode('WebPush: info\0'), clientPublic, serverPublicRaw);
  const ikm = await hkdf(authSecret, sharedSecret, keyInfo, 32);

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, new TextEncoder().encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, new TextEncoder().encode('Content-Encoding: nonce\0'), 12);

  const aesKey = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const padded = concatBytes(plaintext, new Uint8Array([2])); // delimiter 0x02
  const ciphertext = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, aesKey, padded));

  // RFC 8291 header: salt(16) + rs(4) + idlen(1) + keyid(65)
  const rs = new Uint8Array([0, 0, 16, 0]); // 4096
  const idlen = new Uint8Array([serverPublicRaw.length]);
  return concatBytes(salt, rs, idlen, serverPublicRaw, ciphertext);
}

async function sendWebPush(subscription, payloadObj, env) {
  const endpointUrl = new URL(subscription.endpoint);
  const audience = `${endpointUrl.protocol}//${endpointUrl.host}`;
  const jwt = await createVapidJwt(
    audience,
    env.VAPID_SUBJECT || 'mailto:aurasacra@example.com',
    env.VAPID_PUBLIC_KEY,
    env.VAPID_PRIVATE_KEY
  );
  const body = await encryptWebPushPayload(subscription, payloadObj);

  const res = await fetch(subscription.endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Encoding': 'aes128gcm',
      TTL: '86400',
      Authorization: `vapid t=${jwt}, k=${env.VAPID_PUBLIC_KEY}`
    },
    body
  });
  return res.status;
}

async function hashEndpoint(endpoint) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(endpoint));
  return b64UrlEncode(digest);
}

function getLocalHourMinute(timeZone) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date());
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? -1);
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? -1);
    return { hour, minute };
  } catch (e) {
    const now = new Date();
    return { hour: now.getUTCHours(), minute: now.getUTCMinutes() };
  }
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);

    if (url.pathname === '/health') {
      return jsonResponse({ ok: true, service: 'aura-sacra-push' });
    }

    if (request.method === 'POST' && url.pathname === '/subscribe') {
      const data = await request.json();
      if (!data?.subscription?.endpoint) {
        return jsonResponse({ error: 'Missing subscription endpoint' }, 400);
      }
      const key = await hashEndpoint(data.subscription.endpoint);
      await env.SUBSCRIPTIONS.put(
        key,
        JSON.stringify({
          subscription: data.subscription,
          timezone: data.timezone || 'UTC',
          language: data.language || 'it',
          monasticMode: data.monasticMode || 'monastic',
          notificationsEnabled: data.notificationsEnabled !== false,
          updatedAt: new Date().toISOString()
        })
      );
      return jsonResponse({ ok: true });
    }

    if (request.method === 'POST' && url.pathname === '/unsubscribe') {
      const data = await request.json();
      if (data?.endpoint) {
        const key = await hashEndpoint(data.endpoint);
        await env.SUBSCRIPTIONS.delete(key);
      }
      return jsonResponse({ ok: true });
    }

    if (request.method === 'POST' && url.pathname === '/test') {
      const data = await request.json();
      if (!data?.subscription?.endpoint) {
        return jsonResponse({ error: 'Missing subscription' }, 400);
      }
      const isIt = (data.language || 'it') === 'it';
      const status = await sendWebPush(
        data.subscription,
        {
          title: isIt ? '⛪ Aura Sacra • Notifica Push Attiva' : '⛪ Aura Sacra • Push Notifications Active',
          body: isIt
            ? '«Il Signore è il mio pastore: non manco di nulla.» • Salmo 23:1'
            : '«The Lord is my shepherd; I shall not want.» • Psalm 23:1',
          url: './index.html?tab=bible&book=ps&chapter=23'
        },
        env
      );
      return jsonResponse({ ok: status >= 200 && status < 300, pushStatus: status });
    }

    return jsonResponse({ error: 'Not found' }, 404);
  },

  async scheduled(event, env, ctx) {
    let cursor = undefined;
    do {
      const list = await env.SUBSCRIPTIONS.list({ cursor });
      cursor = list.list_complete ? undefined : list.cursor;

      for (const item of list.keys) {
        const raw = await env.SUBSCRIPTIONS.get(item.name);
        if (!raw) continue;
        let subData;
        try { subData = JSON.parse(raw); } catch (e) { continue; }
        if (!subData.notificationsEnabled || subData.monasticMode === 'disabled') continue;

        const slots = MONASTIC_SLOTS[subData.monasticMode] || MONASTIC_SLOTS.monastic;
        const { hour, minute } = getLocalHourMinute(subData.timezone || 'UTC');
        const matched = slots.find((s) => s.hour === hour && Math.abs(s.minute - minute) < 15);
        if (!matched) continue;

        const isIt = (subData.language || 'it') === 'it';
        const status = await sendWebPush(
          subData.subscription,
          {
            title: isIt ? matched.titleIt : matched.titleEn,
            body: isIt ? matched.bodyIt : matched.bodyEn,
            url: matched.url
          },
          env
        );

        // Clean up expired subscriptions (404 / 410 Gone)
        if (status === 404 || status === 410) {
          await env.SUBSCRIPTIONS.delete(item.name);
        }
      }
    } while (cursor);
  }
};
