"use client";
import { useRef, useState, ViewTransition, type KeyboardEvent } from "react";
import { usePathname } from "next/navigation";
import { Link } from "next-transition-router";
import { AnimatePresence, motion } from "framer-motion";

import { CloseIcon, MenuIcon } from "./icons";
import SiteLogo from "./SiteLogo";
import menuItem from "../utils/menu";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bark";

const linkColors = (active: boolean) =>
  active ? "bg-bark text-white" : "text-ink hover:bg-chip";

const SiteMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  const closeMenu = () => setIsMenuOpen(false);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !isMenuOpen) return;
    closeMenu();
    menuButton.current?.focus();
  };

  // A section stays highlighted on its child pages, such as a game under /games.
  const isActive = (url: string) => path === url || path.startsWith(`${url}/`);
  const ariaCurrent = (url: string) =>
    path === url ? "page" : isActive(url) ? "true" : undefined;

  return (
    <nav
      aria-label="Main"
      onKeyDown={handleKeyDown}
      className="sticky top-0 z-60 border-b border-line bg-cream text-ink"
    >
      <div className="mx-auto flex h-[calc(6rem-1px)] max-w-[1180px] items-center justify-between px-6">
        <Link
          href="/"
          aria-label="Rocky.C home"
          onClick={closeMenu}
          className={`flex items-center gap-2.5 rounded-full ${focusRing}`}
        >
          <SiteLogo size={60} />
          {path !== "/" && (
            <ViewTransition name="site-title">
              <span className="font-display text-3xl font-extrabold tracking-tight text-bark">
                Rocky.C
              </span>
            </ViewTransition>
          )}
        </Link>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-2 md:flex">
          {menuItem.map(({ name, url }) => (
            <li key={url}>
              <Link
                href={url}
                aria-current={ariaCurrent(url)}
                className={`inline-flex min-h-11 items-center rounded-full px-5 text-base font-semibold transition-colors ${focusRing} ${linkColors(isActive(url))}`}
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          ref={menuButton}
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-site-menu"
          className={`inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink transition-colors hover:bg-sand md:hidden ${focusRing}`}
        >
          <span className="sr-only">
            {isMenuOpen ? "Close" : "Open"} main menu
          </span>
          {isMenuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {/* Mobile menu overlays the page so game boards keep their size */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-site-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-line bg-cream shadow-lg md:hidden"
          >
            <ul className="flex flex-col gap-1.5 px-6 py-4">
              {menuItem.map(({ name, url }) => (
                <li key={url}>
                  <Link
                    href={url}
                    onClick={closeMenu}
                    aria-current={ariaCurrent(url)}
                    className={`flex min-h-12 items-center rounded-full px-5 text-base font-semibold transition-colors ${focusRing} ${linkColors(isActive(url))}`}
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default SiteMenu;
