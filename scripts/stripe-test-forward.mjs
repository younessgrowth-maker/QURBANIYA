// Relaie en local les événements du compte Stripe de TEST vers le webhook du
// site (équivalent de « stripe listen », sans rien installer).
//
//   npm run stripe:test-forward
//
// À lancer à côté de « npm run dev:test ». Le script lit les événements créés
// depuis son démarrage, les signe avec STRIPE_WEBHOOK_SECRET et les envoie à
// http://localhost:3100/api/stripe/webhook. Il refuse toute clé non « test ».
import Stripe from "stripe";

const key = process.env.STRIPE_SECRET_KEY ?? "";
const secret = process.env.STRIPE_WEBHOOK_SECRET ?? "";
const target = `${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3100"}/api/stripe/webhook`;

if (!/^(sk|rk)_test_/.test(key)) {
  console.error("✗ STRIPE_SECRET_KEY doit être une clé de test.");
  process.exit(1);
}
if (!secret) {
  console.error("✗ STRIPE_WEBHOOK_SECRET est vide.");
  process.exit(1);
}

const TYPES = ["checkout.session.completed", "checkout.session.expired", "charge.refunded"];
// Derrière le proxy d'une session cloud, seul le client fondé sur fetch fonctionne.
const stripe = new Stripe(
  key,
  process.env.NODE_USE_ENV_PROXY === "1" ? { httpClient: Stripe.createFetchHttpClient() } : {},
);
const seen = new Set();
// Petite marge en arrière pour ne pas rater un événement créé juste avant.
let since = Math.floor(Date.now() / 1000) - Number(process.env.SINCE_SECONDS ?? 5);

console.log(`→ Relais des événements Stripe (test) vers ${target}`);

async function tick() {
  const events = await stripe.events.list({ created: { gte: since }, types: TYPES, limit: 50 });
  for (const event of events.data.reverse()) {
    if (seen.has(event.id)) continue;
    seen.add(event.id);
    const payload = JSON.stringify(event);
    const signature = stripe.webhooks.generateTestHeaderString({ payload, secret });
    const res = await fetch(target, {
      method: "POST",
      headers: { "content-type": "application/json", "stripe-signature": signature },
      body: payload,
    });
    console.log(`${new Date().toLocaleTimeString("fr-FR")}  ${event.type}  ${event.id}  → ${res.status}`);
  }
}

for (;;) {
  try {
    await tick();
  } catch (error) {
    console.error("✗", error instanceof Error ? error.message : error);
  }
  await new Promise((r) => setTimeout(r, 2000));
}
