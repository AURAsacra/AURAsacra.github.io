// Web Push Server Configuration for Aura Sacra (Free Cloudflare Worker)
// After deploying push-worker/, paste your Worker URL and VAPID Public Key below.

export const PUSH_CONFIG = {
  // Example: 'https://aura-sacra-push.<your-subdomain>.workers.dev'
  serverUrl: '',
  // Base64URL-encoded VAPID Public Key (generated via npx web-push generate-vapid-keys)
  vapidPublicKey: ''
};
