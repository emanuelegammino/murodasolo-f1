// Chiave pubblica per iscriversi alle notifiche (nessun dato riservato).
import { json, vapidKeys } from '../lib/push-common.mjs';
export default async () => { const k = vapidKeys(); return json({ enabled: !!k, publicKey: k ? k.publicKey : '' }); };
export const config = { path: '/api/push-key' };
