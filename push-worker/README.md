# Server Web Push Gratuito per Aura Sacra (Cloudflare Workers)

Questo worker permette di inviare **notifiche push reali ad app chiusa / schermo bloccato** su **iPhone (iOS 16.4+ PWA)**, **Android** e **Desktop**, usando il piano **100% gratuito** di Cloudflare Workers (100.000 richieste al giorno, nessuna carta di credito richiesta).

## 1. Genera le chiavi VAPID (una sola volta)
```bash
npx web-push generate-vapid-keys
```
Otterrai `Public Key` e `Private Key`.

## 2. Crea il database KV su Cloudflare e pubblica il Worker
```bash
cd push-worker
npx wrangler login
npx wrangler kv namespace create SUBSCRIPTIONS
```
Copia l'`id` mostrato dal comando e incollalo in `push-worker/wrangler.toml` al posto di `REPLACE_WITH_YOUR_KV_NAMESPACE_ID`.

Poi salva le chiavi segrete e pubblica:
```bash
npx wrangler secret put VAPID_PUBLIC_KEY
npx wrangler secret put VAPID_PRIVATE_KEY
npx wrangler secret put VAPID_SUBJECT   # es: mailto:tuamail@gmail.com
npx wrangler deploy
```

## 3. Collega l'URL al sito
Apri `js/push-config.js` e inserisci l'URL del tuo Worker e la `vapidPublicKey`:
```js
export const PUSH_CONFIG = {
  serverUrl: 'https://aura-sacra-push.<tuo-utente>.workers.dev',
  vapidPublicKey: 'LA_TUA_PUBLIC_KEY'
};
```
Infine fai `git push` su GitHub!
