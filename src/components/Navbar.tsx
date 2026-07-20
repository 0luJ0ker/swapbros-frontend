import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, X, MessageCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useUnreadCount } from "../lib/useUnreadCount";
import Logo from "./Logo";

const NAV_LINKS: { label: string; to: string }[] = [
  { label: "Browse", to: "/browse" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "The Feed", to: "/feed" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const unread = useUnreadCount();
  const firstName = user?.name.split(" ")[0];

  return (
    <>
      {/* ---------- NAVBAR ---------- */}
      <header className="sticky top-0 z-30 bg-ink/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-6 sm:px-10 lg:px-16 py-4 lg:py-5">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo size={30} />
          <span className="font-podium text-white font-bold uppercase text-3xl sm:text-4xl tracking-wider">
            SwapBros
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10 font-inter text-sm text-white/80 tracking-widest uppercase">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} to={link.to} className="hover:text-white transition">
              {link.label}
            </Link>
          ))}

          {user && (
            <Link to="/messages" className="relative hover:text-white transition flex items-center">
              <MessageCircle className="w-4 h-4" />
              {unread > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber text-[#171400] text-[9px] font-bold font-mono w-4 h-4 rounded-full flex items-center justify-center">
                  {unread > 9 ? "9+" : unread}
                </span>
              )}
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-5 normal-case tracking-normal">
              <Link to="/profile" className="text-white/60 hover:text-white transition lowercase tracking-widest uppercase text-xs">
                Hi, {firstName}
              </Link>
              <button onClick={() => signOut()} className="hover:text-white transition uppercase tracking-widest text-sm">
                Sign Out
              </button>
            </div>
          ) : (
            <Link to="/sign-in" className="hover:text-white transition">
              Sign In
            </Link>
          )}
        </nav>

        {user ? (
          <Link
            to="/profile"
            className="hidden md:inline-flex items-center gap-2 border border-white/30 hover:border-white/60 hover:bg-white/10 px-6 py-3 text-xs tracking-widest uppercase font-inter transition"
          >
            My Profile
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        ) : (
          <Link
            to="/sign-up"
            className="hidden md:inline-flex items-center gap-2 border border-white/30 hover:border-white/60 hover:bg-white/10 px-6 py-3 text-xs tracking-widest uppercase font-inter transition"
          >
            Join the Swap
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        )}

        <button
          className="md:hidden flex flex-col gap-1.5"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <div className="w-6 h-0.5 bg-white" />
          <div className="w-6 h-0.5 bg-white" />
          <div className="w-4 h-0.5 bg-white" />
        </button>
      </header>

      {/* ---------- MOBILE MENU OVERLAY ---------- */}
      <div
        className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-sm transition-all duration-500 flex flex-col ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="shrink-0 flex items-center justify-between px-6 sm:px-10 py-5">
          <span className="flex items-center gap-2.5">
            <Logo size={26} />
            <span className="font-podium text-white font-bold uppercase text-3xl tracking-wider">
              SwapBros
            </span>
          </span>
          <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <X className="w-7 h-7 text-white" />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="font-podium text-4xl sm:text-5xl text-white uppercase"
              style={{
                transitionDelay: `${i * 80 + 100}ms`,
                transitionProperty: "opacity, transform",
                transitionDuration: "500ms",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              }}
            >
              {link.label}
            </Link>
          ))}

          {user ? (
            <>
              <Link
                to="/messages"
                onClick={() => setMenuOpen(false)}
                className="font-podium text-4xl sm:text-5xl text-white uppercase flex items-center gap-3"
                style={{
                  transitionDelay: `${NAV_LINKS.length * 80 + 100}ms`,
                  transitionProperty: "opacity, transform",
                  transitionDuration: "500ms",
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                }}
              >
                Messages
                {unread > 0 && (
                  <span className="bg-amber text-[#171400] text-sm font-bold font-mono w-7 h-7 rounded-full flex items-center justify-center">
                    {unread > 9 ? "9+" : unread}
                  </span>
                )}
              </Link>
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="font-podium text-4xl sm:text-5xl text-white uppercase"
                style={{
                  transitionDelay: `${(NAV_LINKS.length + 1) * 80 + 100}ms`,
                  transitionProperty: "opacity, transform",
                  transitionDuration: "500ms",
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                }}
              >
                My Profile
              </Link>
              <button
                onClick={() => {
                  signOut();
                  setMenuOpen(false);
                }}
                className="mt-2 inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-xs tracking-widest uppercase font-inter text-white"
                style={{
                  transitionDelay: `${(NAV_LINKS.length + 2) * 80 + 100}ms`,
                  transitionProperty: "opacity, transform",
                  transitionDuration: "500ms",
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/sign-in"
                onClick={() => setMenuOpen(false)}
                className="font-podium text-4xl sm:text-5xl text-white uppercase"
                style={{
                  transitionDelay: `${NAV_LINKS.length * 80 + 100}ms`,
                  transitionProperty: "opacity, transform",
                  transitionDuration: "500ms",
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                }}
              >
                Sign In
              </Link>
              <Link
                to="/sign-up"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-xs tracking-widest uppercase font-inter text-white"
                style={{
                  transitionDelay: `${(NAV_LINKS.length + 1) * 80 + 100}ms`,
                  transitionProperty: "opacity, transform",
                  transitionDuration: "500ms",
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                }}
              >
                Join the Swap
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}
