#!/bin/sh
# Lance le site sur l'environnement de TEST (base Supabase de test, Stripe en
# mode test), sans jamais toucher à la production.
#
#   npm run dev:test        → http://localhost:3100
#
# Les valeurs viennent de .env.test.local (modèle : .env.test.example).
# Le fichier .env.local habituel pointe sur la production : toutes les
# variables connues sont donc d'abord définies à vide ici, pour qu'il ne
# puisse plus rien fournir, puis le script refuse de démarrer au moindre doute.
set -e
cd "$(dirname "$0")/.."

ENV_FILE=".env.test.local"
PROD_SUPABASE_REF="smhpeolksotaabdnfcxf"

if [ ! -f "$ENV_FILE" ]; then
  echo "✗ $ENV_FILE introuvable. Copiez .env.test.example et remplissez-le." >&2
  exit 1
fi

for v in NEXT_PUBLIC_SUPABASE_URL NEXT_PUBLIC_SUPABASE_ANON_KEY SUPABASE_SERVICE_ROLE_KEY \
  STRIPE_SECRET_KEY STRIPE_WEBHOOK_SECRET RESEND_API_KEY WHAPI_TOKEN ALERT_WHATSAPP_TO CRON_SECRET \
  UNSUBSCRIBE_SECRET ADMIN_EMAILS ANALYTICS_TEST_EMAILS NEXT_PUBLIC_BASE_URL NEXT_PUBLIC_INTL_URL; do
  export "$v="
done

set -a
# shellcheck disable=SC1090
. "./$ENV_FILE"
set +a

fail() { echo "✗ $1" >&2; exit 1; }

[ -n "$NEXT_PUBLIC_SUPABASE_URL" ] || fail "NEXT_PUBLIC_SUPABASE_URL est vide."
case "$NEXT_PUBLIC_SUPABASE_URL" in
  *"$PROD_SUPABASE_REF"*) fail "NEXT_PUBLIC_SUPABASE_URL pointe sur la base de PRODUCTION." ;;
esac
[ -n "$NEXT_PUBLIC_SUPABASE_ANON_KEY" ] || fail "NEXT_PUBLIC_SUPABASE_ANON_KEY est vide."
[ -n "$SUPABASE_SERVICE_ROLE_KEY" ] || fail "SUPABASE_SERVICE_ROLE_KEY est vide (clé du projet de test)."
case "$STRIPE_SECRET_KEY" in
  sk_test_*|rk_test_*) ;;
  "") fail "STRIPE_SECRET_KEY est vide (clé secrète Stripe en mode test)." ;;
  *) fail "STRIPE_SECRET_KEY n'est pas une clé de test (elle doit commencer par sk_test_)." ;;
esac
[ -n "$STRIPE_WEBHOOK_SECRET" ] || fail "STRIPE_WEBHOOK_SECRET est vide."

PORT="${PORT:-3100}"
export NEXT_PUBLIC_BASE_URL="http://localhost:$PORT"

echo "✓ Environnement de test : $NEXT_PUBLIC_SUPABASE_URL · Stripe en mode test"
[ -n "$RESEND_API_KEY" ] || echo "  (emails désactivés : RESEND_API_KEY vide)"
[ -n "$WHAPI_TOKEN" ] || echo "  (WhatsApp désactivé : WHAPI_TOKEN vide)"

if [ "$1" = "--check" ]; then exit 0; fi
if [ "$1" = "--run" ]; then shift; exec "$@"; fi
exec npx next dev -p "$PORT"
