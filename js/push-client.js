// Web Push Subscription Client for iOS 16.4+ PWA, Android Chrome & Desktop
import { PUSH_CONFIG } from './push-config.js';
import { getSetting, saveSetting } from './db.js';
import { getLanguage } from './i18n.js';

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export function getEffectivePushConfig() {
  const customUrl = (() => {
    try { return localStorage.getItem('aurasacra_push_server_url') || ''; } catch (e) { return ''; }
  })();
  const customKey = (() => {
    try { return localStorage.getItem('aurasacra_push_vapid_key') || ''; } catch (e) { return ''; }
  })();
  return {
    serverUrl: (customUrl || PUSH_CONFIG.serverUrl || '').replace(/\/+$/, ''),
    vapidPublicKey: (customKey || PUSH_CONFIG.vapidPublicKey || '').trim()
  };
}

export function isPushSupported() {
  return (
    typeof window !== 'undefined' &&
    'serviceWorker' in navigator &&
    'PushManager' in window &&
    'Notification' in window
  );
}

export function isPushConfigured() {
  const cfg = getEffectivePushConfig();
  return Boolean(cfg.serverUrl && cfg.vapidPublicKey);
}

async function buildSubscriberPayload(subscription, overrides = {}) {
  const monasticConfig = await getSetting('monastic_config', { mode: 'monastic', notificationsEnabled: true });
  const lang = overrides.language || getLanguage() || 'it';
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  return {
    subscription: subscription.toJSON ? subscription.toJSON() : subscription,
    timezone: tz,
    language: lang,
    monasticMode: overrides.mode || monasticConfig?.mode || 'monastic',
    notificationsEnabled: overrides.notificationsEnabled ?? monasticConfig?.notificationsEnabled ?? true
  };
}

export async function subscribeToPush(overrides = {}) {
  if (!isPushSupported() || !isPushConfigured()) {
    return { ok: false, reason: 'not_configured_or_unsupported' };
  }
  if (Notification.permission !== 'granted') {
    return { ok: false, reason: 'permission_not_granted' };
  }

  try {
    const { serverUrl, vapidPublicKey } = getEffectivePushConfig();
    const reg = await navigator.serviceWorker.ready;
    let subscription = await reg.pushManager.getSubscription();

    if (!subscription) {
      subscription = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey)
      });
    }

    const payload = await buildSubscriberPayload(subscription, overrides);
    const res = await fetch(`${serverUrl}/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      return { ok: false, reason: `server_${res.status}` };
    }
    await saveSetting('push_subscribed', true);
    return { ok: true, subscription };
  } catch (err) {
    console.warn('Web Push subscribe notice:', err);
    return { ok: false, reason: err?.message || 'subscribe_error' };
  }
}

export async function syncPushPreferences(overrides = {}) {
  if (!isPushSupported() || !isPushConfigured() || Notification.permission !== 'granted') {
    return false;
  }
  try {
    const reg = await navigator.serviceWorker.ready;
    const subscription = await reg.pushManager.getSubscription();
    if (!subscription) {
      const res = await subscribeToPush(overrides);
      return res.ok;
    }
    const { serverUrl } = getEffectivePushConfig();
    const payload = await buildSubscriberPayload(subscription, overrides);
    const res = await fetch(`${serverUrl}/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.ok;
  } catch (err) {
    console.warn('Push sync notice:', err);
    return false;
  }
}

export async function unsubscribeFromPush() {
  if (!isPushSupported()) return false;
  try {
    const reg = await navigator.serviceWorker.ready;
    const subscription = await reg.pushManager.getSubscription();
    if (!subscription) return true;

    const { serverUrl } = getEffectivePushConfig();
    if (serverUrl) {
      await fetch(`${serverUrl}/unsubscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ endpoint: subscription.endpoint })
      }).catch(() => {});
    }
    await subscription.unsubscribe();
    await saveSetting('push_subscribed', false);
    return true;
  } catch (err) {
    console.warn('Push unsubscribe notice:', err);
    return false;
  }
}

export async function sendTestPushNotification() {
  if (!isPushSupported() || !isPushConfigured()) {
    return { ok: false, reason: 'not_configured' };
  }
  const subResult = await subscribeToPush();
  if (!subResult.ok) return subResult;

  const { serverUrl } = getEffectivePushConfig();
  const payload = await buildSubscriberPayload(subResult.subscription);
  const res = await fetch(`${serverUrl}/test`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return { ok: res.ok };
}
