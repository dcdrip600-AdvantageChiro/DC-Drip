import type { ReactNode } from "react";
import { SiteHeader, bookUrl } from "@/components/site-header";
import dcDripLogo from "@/assets/dc-drip-logo.svg";

export function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-foreground">
      <SiteHeader active="blog" />
      <main>{children}</main>

      <section className="px-4 pb-16 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-lg bg-deep p-8 text-white shadow-glow md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-aqua">Ready for your reset?</p>
            <h2 className="mt-3 font-display text-3xl font-light text-white">
              A real person will help you book.
            </h2>
          </div>
          <a
            href={bookUrl}
            className="inline-flex shrink-0 justify-center rounded-full bg-coral px-7 py-4 text-sm font-black uppercase tracking-[0.14em] text-white"
          >
            Book Your Session
          </a>
        </div>
      </section>

      <footer className="border-t border-border bg-deep px-4 py-8 pb-28 text-white sm:px-6 md:pb-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <img src={dcDripLogo} alt="DC Drip" className="h-14 w-48 rounded bg-white/95 object-contain object-left p-2" />
            <p className="mt-2 text-sm text-white/70">
              Hydrate. Heal. Elevate. Serving DC, Maryland, and Virginia.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-bold">
            <a href="https://www.instagram.com/dc_drip/">Instagram</a>
            <a href="https://www.facebook.com/dcdrip">Facebook</a>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 p-3 backdrop-blur md:hidden">
        <a
          href={bookUrl}
          className="block rounded-full bg-coral px-4 py-3 text-center text-sm font-black text-white"
        >
          Book
        </a>
      </div>
    </div>
  );
}
