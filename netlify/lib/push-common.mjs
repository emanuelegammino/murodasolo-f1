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

import { createECDH } from 'node:crypto';

// La chiave pubblica viene ricavata dalla privata: così le due chiavi corrispondono sempre
export function vapidKeys() {
  const priv = String(process.env.VAPID_PRIVATE_KEY || '').trim();
  if (!priv) return null;
  try {
    const ecdh = createECDH('prime256v1');
    ecdh.setPrivateKey(Buffer.from(priv.replace(/-/g, '+').replace(/_/g, '/'), 'base64'));
    const pub = ecdh.getPublicKey().toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return { publicKey: pub, privateKey: priv };
  } catch (_) { return null; }
}

export function pushConfigured() {
  return !!vapidKeys();
}

export function validSubscription(sub) {
  return sub && typeof sub.endpoint === 'string' && /^https:\/\//.test(sub.endpoint)
    && sub.keys && typeof sub.keys.p256dh === 'string' && typeof sub.keys.auth === 'string'
    && sub.endpoint.length < 1000;
}
