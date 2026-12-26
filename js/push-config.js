// Web Push Server Configuration for Aura Sacra (Free Cloudflare Worker)
// After deploying push-worker/, paste your Worker URL and VAPID Public Key below.

export const PUSH_CONFIG = {
  // Example: 'https://aura-sacra-push.<your-subdomain>.workers.dev'
  serverUrl: 'https://aura-sacra-push.aquiltheeagle.workers.dev',
  // Base64URL-encoded VAPID Public Key (generated via npx web-push generate-vapid-keys)
  vapidPublicKey: 'BBikub14UnHES6d2rL1J2u0MUwM_kxR-pic8zNnSY29Rv4ptt2FU-YL_6KkIW7zH_7VLao9VTWV-R6FIrnZ1AQM'
};
