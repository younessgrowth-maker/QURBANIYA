#!/bin/sh
# Prépare l'environnement de TEST dans une session cloud (Linux + Docker), sans
# aucune clé Supabase : une base locale est créée à partir de supabase/migrations.
#
#   npm run test:cloud      → base locale + .env.test.local
#   npm run dev:test        → site sur http://localhost:3100
#
# Stripe : la clé de test reste hors du dépôt et du conteneur. Elle est
# enregistrée comme « network secret » sur api.stripe.com et ajoutée aux
# requêtes par le proxy de la session. Le script vérifie auprès de Stripe que
# c'est bien une clé de TEST, et s'arrête si c'est une clé réelle.
set -e
cd "$(dirname "$0")/.."
REPO="$(pwd)"
ENV_FILE=".env.test.local"
WORK="${QURBANIYA_TEST_DIR:-/tmp/qurbaniya-supabase}"
CLI="supabase@3.8.0"
fail() { echo "✗ $1" >&2; exit 1; }

# Ne jamais écraser un fichier rempli à la main (poste de développement).
if [ -f "$ENV_FILE" ] && ! grep -q '^# genere-par-cloud-test' "$ENV_FILE"; then
  fail "$ENV_FILE existe déjà et n'a pas été créé par ce script."
fi

command -v docker >/dev/null || fail "Docker est nécessaire."
if ! docker info >/dev/null 2>&1; then
  nohup dockerd >/tmp/dockerd.log 2>&1 &
  i=0
  until docker info >/dev/null 2>&1; do
    i=$((i + 1)); [ "$i" -lt 30 ] || fail "Docker ne démarre pas (/tmp/dockerd.log)."
    sleep 1
  done
fi

mkdir -p "$WORK"
cd "$WORK"
[ -f supabase/config.jsonc ] || npx --yes "$CLI" init --yes >/dev/null 2>&1
sed -i -E \
  -e 's#"site_url": "[^"]*"#"site_url": "http://localhost:3100"#' \
  -e 's#"additional_redirect_urls": \[[^]]*\]#"additional_redirect_urls": ["http://localhost:3100/**"]#' \
  supabase/config.jsonc
rm -rf supabase/migrations
cp -R "$REPO/supabase/migrations" supabase/migrations
echo "→ Démarrage de la base de test (1 à 2 minutes la première fois)…"
npx --yes "$CLI" start -x studio,realtime,edge-runtime,logflare,vector,imgproxy,postgres-meta,supavisor \
  >"$WORK/start.log" 2>&1 || fail "La base ne démarre pas (voir $WORK/start.log)."
# Base déjà créée lors d'un lancement précédent : ajoute les migrations manquantes.
npx --yes "$CLI" migration up --local >>"$WORK/start.log" 2>&1 || fail "Migration en échec (voir $WORK/start.log)."
STATUS="$(npx --yes "$CLI" status -o env 2>/dev/null)"
value() { printf '%s\n' "$STATUS" | sed -n "s/^$1=//p" | tr -d '"'; }

API_URL="$(value API_URL)"
DB_URL="$(value DB_URL)"
case "$API_URL" in
  http://127.0.0.1:*|http://localhost:*) ;;
  *) fail "L'adresse de la base n'est pas locale : $API_URL" ;;
esac

cd "$REPO"
YEAR="$(sed -n 's/^export const CURRENT_YEAR = \([0-9]*\).*/\1/p' lib/constants.ts)"
[ -n "$YEAR" ] || fail "CURRENT_YEAR introuvable dans lib/constants.ts."
psql "$DB_URL" -q -v ON_ERROR_STOP=1 -c "insert into public.inventory (year, total_slots, reserved_slots, is_open)
  values ($YEAR, 20, 0, true) on conflict (year) do nothing"

random() { od -An -N24 -tx1 /dev/urandom | tr -d ' \n'; }
umask 077
cat >"$ENV_FILE" <<EOF
# genere-par-cloud-test
NEXT_PUBLIC_SUPABASE_URL=$API_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=$(value ANON_KEY)
SUPABASE_SERVICE_ROLE_KEY=$(value SERVICE_ROLE_KEY)
# Valeur factice : la vraie clé de test est ajoutée par le proxy de la session.
STRIPE_SECRET_KEY=sk_test_ajoutee_par_le_proxy
NODE_USE_ENV_PROXY=1
STRIPE_WEBHOOK_SECRET=whsec_$(random)
CRON_SECRET=$(random)
UNSUBSCRIBE_SECRET=$(random)
ADMIN_EMAILS=admin@example.com
ANALYTICS_TEST_EMAILS=
EOF
echo "✓ Base de test : $API_URL (emails de connexion : $(value MAILPIT_URL))"

BALANCE="$(curl -sS -m 20 -H 'Authorization: Bearer sk_test_ajoutee_par_le_proxy' https://api.stripe.com/v1/balance 2>&1 || true)"
if printf '%s' "$BALANCE" | grep -q '"livemode": *false'; then
  echo "✓ Stripe : clé de test"
elif printf '%s' "$BALANCE" | grep -q '"livemode": *true'; then
  rm -f "$ENV_FILE"
  fail "La clé Stripe enregistrée est une clé RÉELLE. Remplacez-la par la clé de test."
else
  echo "! Stripe indisponible : paiement non testable (clé de test ou accès réseau manquant)."
fi
echo "→ npm run dev:test"
