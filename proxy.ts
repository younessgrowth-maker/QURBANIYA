import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isAdminEmail } from "@/lib/admin";
import { siteRedirect } from "@/lib/site";

const PROTECTED_ROUTES = ["/mes-commandes", "/admin"];

export async function proxy(request: NextRequest) {
  const { pathname, searchParams, search } = request.nextUrl;

  // Français sur le .fr, autres langues sur le domaine international.
  const otherSite = siteRedirect(request.headers.get("host"), pathname);
  if (otherSite) return NextResponse.redirect(`${otherSite}${search}`, 301);

  // If a Supabase magic-link code ends up anywhere other than /auth/callback
  // (e.g. because Supabase Site URL overrode emailRedirectTo), funnel it through
  // our callback handler so the session is established correctly.
  const code = searchParams.get("code");
  if (code && pathname !== "/auth/callback") {
    const callback = new URL("/auth/callback", request.url);
    callback.searchParams.set("code", code);
    callback.searchParams.set(
      "next",
      pathname === "/" ? "/mes-commandes" : pathname
    );
    return NextResponse.redirect(callback);
  }

  // ─── Attribution : capter ?aff= (affiliation) ───
  // Cookie 30j lu côté client sur /commander. Format strict pour éviter
  // la pollution cookie : code partenaire affilié, 3-24 chars + tirets.
  const aff = searchParams.get("aff");
  const hasAff = !!aff && /^[A-Z0-9-]{3,24}$/i.test(aff);
  if (hasAff) {
    const response = NextResponse.next({ request });
    response.cookies.set("qrb_aff", aff!.toUpperCase(), {
      maxAge: 60 * 60 * 24 * 30, // 30 jours
      sameSite: "lax" as const,
      path: "/",
      secure: process.env.NODE_ENV === "production",
    });
    // Si la route n'est pas protégée on retourne tout de suite, sinon on
    // continue le check auth ci-dessous (cookie déjà posé sur la response).
    if (!PROTECTED_ROUTES.some((r) => pathname.startsWith(r))) {
      return response;
    }
  }

  // Seules les routes protégées demandent une vérification de session.
  if (!PROTECTED_ROUTES.some((r) => pathname.startsWith(r))) {
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            response = NextResponse.next({ request });
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // /admin : être connecté ne suffit pas, il faut être dans la whitelist.
  // Défense en profondeur : chaque page admin revérifie (lib/admin-guard.ts).
  if (pathname.startsWith("/admin") && !isAdminEmail(user.email)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return response;
}

export const config = {
  matcher: [
    // Protected routes
    "/mes-commandes/:path*",
    "/admin/:path*",
    // Catch magic-link code on any non-asset route
    "/((?!_next/static|_next/image|favicon.ico|api/).*)",
  ],
};
