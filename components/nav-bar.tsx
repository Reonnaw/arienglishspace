"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Spark from "./spark";
import AstronautAvatar from "./astronaut-avatar";
import { logout } from "@/app/auth/actions";

const links = [
  { label: "Home", href: "/home" },
  { label: "Modules", href: "/modules" },
  { label: "Live Classes", href: "/classes" },
  { label: "Level Test", href: "/placement" },
  { label: "Missions", href: "/mission" },
  { label: "About", href: "/about" },
];

const logoutBtn = "cursor-pointer text-xs font-bold text-text-dark/50 hover:text-primary";

export default function NavBar({ userName, isAdmin }: { userName: string | null; isAdmin: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items = isAdmin ? [...links, { label: "Admin", href: "/admin" }] : links;
  const isActive = (href: string) =>
    href === "/modules" ? pathname.startsWith("/modules") : pathname === href;

  return (
    <nav className="fixed top-3 left-0 right-0 z-50 px-3">
      <div className="pebble mx-auto flex max-w-6xl items-center justify-between border-2 border-primary bg-white/95 px-5 py-2.5 shadow-[6px_6px_0_0_rgba(207,0,94,0.45)] backdrop-blur-md">
        <Link href="/home" className="flex items-center gap-1.5">
          <Spark size={22} className="animate-spark-pulse" />
          <span className="text-groovy text-2xl leading-none">Ari</span>
          <span className="hidden text-xs font-bold tracking-wide text-primary/80 sm:inline">
            ENGLISH SPACE
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {items.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative flex items-center gap-1.5 text-sm font-bold transition-colors ${
                  active ? "text-primary" : "text-text-dark/60 hover:text-primary"
                }`}
              >
                {active && <Spark size={13} className="animate-spark-pulse" />}
                {l.label}
              </Link>
            );
          })}
          {userName ? (
            <div className="ml-2 flex items-center gap-2">
              <div title={userName} className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-light ring-2 ring-primary/30">
                <AstronautAvatar size={34} />
              </div>
              <form action={logout}>
                <button className={logoutBtn}>Log out</button>
              </form>
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="retro-3d ml-2 rounded-full border-2 border-primary bg-primary px-4 py-1.5 text-sm font-bold text-white"
            >
              Log in
            </Link>
          )}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className={`block h-0.5 w-5 bg-primary transition-all ${
              open ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-primary transition-all ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-primary transition-all ${
              open ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {open && (
        <div className="pebble mx-auto mt-2 max-w-6xl border-2 border-primary bg-white px-4 pb-4 pt-3 shadow-[6px_6px_0_0_rgba(207,0,94,0.45)] lg:hidden">
          {items.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold ${
                  active ? "bg-bg-light text-primary" : "text-text-dark/60 hover:bg-bg-light"
                }`}
              >
                {active && <Spark size={13} />}
                {l.label}
              </Link>
            );
          })}
          {userName ? (
            <div className="mt-2 flex items-center gap-2 px-3">
              <AstronautAvatar size={28} />
              <span className="flex-1 truncate text-xs font-semibold text-text-dark/50">{userName}</span>
              <form action={logout}>
                <button className={logoutBtn}>Log out</button>
              </form>
            </div>
          ) : (
            <Link
              href="/auth/login"
              onClick={() => setOpen(false)}
              className="mt-2 flex rounded-lg px-3 py-2 text-sm font-bold text-primary hover:bg-bg-light"
            >
              Log in / Sign up
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
