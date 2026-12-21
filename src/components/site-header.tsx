import { useEffect, useRef } from "react";
import dcDripLogo from "@/assets/dc-drip-logo.svg";

export const bookUrl = "https://dc-drip.janeapp.com/";

type NavItem = { key: string; label: string; href: string };

// Section links point at anchors on the home page. On the home page we keep
// them as plain "#section" links so they scroll in place; on other pages
// (like /blog) they are prefixed with "/" so they jump back to the home page.
function getNavItems(onHome: boolean): NavItem[] {
  const section = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  return [
    { key: "home", label: "Home", href: onHome ? "#top" : "/" },
    { key: "about", label: "About", href: section("about") },
    { key: "services", label: "Services", href: section("services") },
    { key: "membership", label: "Membership", href: section("membership") },
    { key: "stories", label: "Client Stories", href: section("stories") },
    { key: "blog", label: "Blog", href: "https://blog.dc-drip.com" },
    { key: "contact", label: "Contact Us", href: section("contact") },
  ];
}

export function SiteHeader({
  onHome = false,
  active,
  onBookClick,
}: {
  onHome?: boolean;
  active?: string;
  onBookClick?: () => void;
}) {
  const navItems = getNavItems(onHome);
  const mobileRow = useRef<HTMLDivElement>(null);

  // On phones the menu is a sideways-scrolling row; bring the current page's
  // pill into view so visitors can see where they are.
  useEffect(() => {
    const row = mobileRow.current;
    const pill = row?.querySelector<HTMLElement>('[aria-current="page"]');
    if (row && pill) row.scrollLeft = pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2;
  }, [active]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/92 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href={onHome ? "#top" : "/"} className="flex shrink-0 items-center gap-3">
          <img src={dcDripLogo} alt="DC Drip" className="h-14 w-48 object-contain object-left" />
        </a>

        <div className="hidden items-center gap-1 lg:flex xl:gap-2">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              aria-current={active === item.key ? "page" : undefined}
              className={
                active === item.key
                  ? "whitespace-nowrap rounded-full bg-secondary px-3 py-2 text-sm font-bold text-deep xl:px-4"
                  : "whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold text-muted-foreground transition hover:bg-secondary hover:text-deep xl:px-4"
              }
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href={bookUrl}
          onClick={onBookClick}
          className="rounded-full bg-coral px-4 py-2.5 text-sm font-black text-white shadow-gold"
        >
          Book
        </a>
      </nav>

      <div ref={mobileRow} className="relative flex gap-2 overflow-x-auto border-t border-border px-4 py-2 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
        {navItems.map((item) => (
          <a
            key={item.key}
            href={item.href}
            aria-current={active === item.key ? "page" : undefined}
            className={
              active === item.key
                ? "shrink-0 rounded-full bg-deep px-4 py-2 text-sm font-bold text-white"
                : "shrink-0 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-deep"
            }
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}
