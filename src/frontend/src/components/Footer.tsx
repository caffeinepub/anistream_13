import { Link } from "@tanstack/react-router";
import { SiDiscord, SiInstagram, SiX, SiYoutube } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="mt-auto border-t"
      style={{
        background: "oklch(var(--surface))",
        borderColor: "oklch(var(--border))",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(var(--orange)), oklch(var(--teal)))",
                }}
              >
                <span className="text-white font-bold text-xs">A</span>
              </div>
              <span className="font-bold text-foreground">
                Ani<span style={{ color: "oklch(var(--teal))" }}>Stream</span>
              </span>
            </div>
            <p className="text-sm" style={{ color: "oklch(var(--text-dim))" }}>
              Your ultimate anime streaming destination. Watch and download your
              favorite series.
            </p>
            <div className="flex gap-3 mt-4">
              {[
                { Icon: SiX, href: "#" },
                { Icon: SiInstagram, href: "#" },
                { Icon: SiYoutube, href: "#" },
                { Icon: SiDiscord, href: "#" },
              ].map(({ Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  className="w-8 h-8 rounded-md flex items-center justify-center transition-colors hover:bg-white/10"
                  style={{ color: "oklch(var(--text-dim))" }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-foreground">
              Browse
            </h4>
            <ul className="space-y-2">
              {["Action", "Fantasy", "Romance", "Sci-Fi", "Horror"].map((g) => (
                <li key={g}>
                  <Link
                    to="/"
                    className="text-sm transition-colors hover:text-foreground"
                    style={{ color: "oklch(var(--text-dim))" }}
                  >
                    {g}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-foreground">
              Account
            </h4>
            <ul className="space-y-2">
              {[
                "Sign In",
                "Profile",
                "Watch History",
                "Downloads",
                "Settings",
              ].map((item) => (
                <li key={item}>
                  <span
                    className="text-sm"
                    style={{ color: "oklch(var(--text-dim))" }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-foreground">
              Admin
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/admin"
                  className="text-sm transition-colors hover:text-foreground"
                  style={{ color: "oklch(var(--text-dim))" }}
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/series/new"
                  className="text-sm transition-colors hover:text-foreground"
                  style={{ color: "oklch(var(--text-dim))" }}
                >
                  Add Series
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/episodes/new"
                  className="text-sm transition-colors hover:text-foreground"
                  style={{ color: "oklch(var(--text-dim))" }}
                >
                  Add Episode
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: "oklch(var(--border))" }}
        >
          <p className="text-xs" style={{ color: "oklch(var(--text-dim))" }}>
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs" style={{ color: "oklch(var(--text-dim))" }}>
            All rights reserved. For entertainment purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
