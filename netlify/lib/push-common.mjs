// Funzioni comuni per le notifiche push di Murodasolo F1.
// Variabili d'ambiente richieste su Netlify: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY
// (nessuna chiave segreta di Supabase: iscrizioni tramite funzioni del database,
//  lettura degli iscritti con l'accesso dell'admin)
export const SUPABASE_URL = 'https://mhtmdghkvgykheacczvm.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_NmRf6XAOCvPg-kiXp8NvZQ_bCvQ00ez';
export const ADMIN_EMAIL = 'emagammino@gmail.com';

export const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
});

// Richieste anonime (solo le funzioni del database pensate per gli iscritti)
export function anonHeaders(extra = {}) {
  return { apikey: SUPABASE_PUBLISHABLE_KEY, ...extra };
}
// Richieste con l'accesso dell'admin
export function adminHeaders(token, extra = {}) {
  return { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${token}`, ...extra };
}

export function pushConfigured() {
  return !!(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);
}

export function validSubscription(sub) {
  return sub && typeof sub.endpoint === 'string' && /^https:\/\//.test(sub.endpoint)
    && sub.keys && typeof sub.keys.p256dh === 'string' && typeof sub.keys.auth === 'string'
    && sub.endpoint.length < 1000;
}
