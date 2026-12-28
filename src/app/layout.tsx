import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import "./globals.css";

// Fonts are vendored rather than fetched from Google at build time, so the
// image builds (and rebuilds) on a home server with no outbound access, and
// nothing is requested from a third party at runtime. Each family is split
// into latin and latin-ext; the browser only pulls the ext file if a name on
// the page needs a glyph the latin subset does not carry. Chakra Petch is the
// Dystopian brand face (SIL Open Font License, fonts/OFL-chakra-petch.txt);
// Cinzel is kept only for text that imitates the game.
const sans = localFont({
  src: [
    { path: "./fonts/chakra-petch-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/chakra-petch-latin-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/chakra-petch-latin-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/chakra-petch-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-chakra",
  display: "swap",
});
const sansExt = localFont({
  src: [
    { path: "./fonts/chakra-petch-latin-ext-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/chakra-petch-latin-ext-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/chakra-petch-latin-ext-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/chakra-petch-latin-ext-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-chakra-ext",
  display: "swap",
});
const game = localFont({
  src: "./fonts/cinzel-latin.woff2",
  variable: "--font-cinzel",
  weight: "400 700",
  display: "swap",
});
const gameExt = localFont({
  src: "./fonts/cinzel-latin-ext.woff2",
  variable: "--font-cinzel-ext",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Dystopian Halls", template: "%s - Dystopian Halls" },
  description: "An archive of every Path of Exile character you have ever played, league by league.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-colorway="ultraviolet"
      className={`${sans.variable} ${sansExt.variable} ${game.variable} ${gameExt.variable}`}
    >
      <body className="antialiased">
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-40 border-b border-line bg-surface">
            <div className="flex min-h-12 items-center justify-between gap-6 py-1 pr-5 pl-4">
              <div className="flex items-center gap-4">
                <Link href="/" className="dys-brand">
                  {/* eslint-disable-next-line @next/next/no-img-element -- a fixed 28px SVG */}
                  <img src="/brand/halls.svg" alt="" />
                  <span>
                    <i>Dystopian </i>Halls
                  </span>
                </Link>
                <span className="hidden text-[13px] text-muted lg:inline">Path of Exile archive</span>
              </div>
              <nav className="flex items-center gap-5 text-sm">
                <Link href="/players" className="link">
                  Players
                </Link>
                <Link href="/players/new" className="btn btn-compact">
                  Create profile
                </Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto w-full max-w-[1400px] flex-1 px-5 py-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
