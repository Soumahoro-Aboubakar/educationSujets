/**
 * Adresse publique du site web (pages « Mon abonnement », retours de paiement…).
 *
 * En production, le site officiel est https://fatafalta.com. Une valeur FRONTEND_URL héritée
 * de l'ancien hébergement (*.onrender.com) ou pointant vers localhost est ignorée : l'application
 * enverrait sinon ses utilisateurs vers l'ancien site.
 */
const PRODUCTION_WEB_URL = 'https://fatafalta.com';
const OBSOLETE_HOST = /\/\/(localhost|127\.0\.0\.1|[^/]*\.onrender\.com)(:|\/|$)/i;

let warned = false;
const resolvePublicWebUrl = (env = process.env, { warn = true } = {}) => {
  const configured = String(env.FRONTEND_URL || '').trim().replace(/\/+$/, '');
  if (env.NODE_ENV !== 'production') return configured || 'http://localhost:3000';
  if (configured && !OBSOLETE_HOST.test(configured)) return configured;
  if (warn && !warned) {
    warned = true;
    console.warn(`[config] FRONTEND_URL ${configured ? 'désigne un ancien hébergement ou localhost' : 'non défini'} en production : ${PRODUCTION_WEB_URL} utilisé.`);
  }
  return PRODUCTION_WEB_URL;
};

module.exports = { PRODUCTION_WEB_URL, resolvePublicWebUrl };
