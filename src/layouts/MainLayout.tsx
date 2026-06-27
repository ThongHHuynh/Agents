import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Solutions", to: "/solutions" },
  { label: "About", to: "/about" },
  { label: "Story", to: "/story" },
  { label: "Contact", to: "/contact" }
];

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-page text-text-primary">
      <Navbar />
      <main key={location.pathname} className="page-transition">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-sidebar text-sm font-semibold text-white">SQ</span>
            <span>
              <span className="block text-lg font-semibold leading-5">SensQ</span>
              <span className="block text-xs text-slate-500">Robotics automation</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-semibold transition ${
                    isActive ? "bg-sidebar text-white" : "text-slate-600 hover:bg-field hover:text-text-primary"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-line bg-white text-text-primary transition hover:border-slate-400 hover:bg-field md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </header>
      <div
        className={`fixed inset-0 top-16 z-30 bg-sidebar/30 transition-opacity duration-200 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        className={`fixed left-0 right-0 top-16 z-40 border-t border-border-line bg-white shadow-md transition duration-200 md:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-3" aria-label="Mobile primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-md px-3 py-3 text-sm font-semibold transition ${
                  isActive ? "bg-sidebar text-white" : "text-slate-600 hover:bg-field hover:text-text-primary"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <div className="text-lg font-semibold">SensQ</div>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
            Robotics and automation systems for teams evaluating mobile robots, vision inspection, production robots, and custom integration.
          </p>
        </div>
        <nav className="flex flex-wrap gap-3 text-sm font-semibold text-slate-600" aria-label="Footer">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className="transition hover:text-text-primary">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-border-line px-4 py-4 text-center text-xs text-slate-500">© {year} SensQ. All rights reserved.</div>
    </footer>
  );
}
