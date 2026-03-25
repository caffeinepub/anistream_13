import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouter } from "@tanstack/react-router";
import { LogIn, LogOut, Search, Shield, X } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const qc = useQueryClient();
  const router = useRouter();
  const { data: isAdmin } = useIsAdmin();

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      qc.clear();
    } else {
      try {
        await login();
      } catch (e: any) {
        if (e.message === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.navigate({ to: "/", search: { q: searchTerm } as any });
      setSearchOpen(false);
    }
  };

  const navLinks = [
    { label: "Browse", to: "/" },
    { label: "Action", to: "/?genre=action" },
    { label: "Fantasy", to: "/?genre=fantasy" },
    { label: "Popular", to: "/" },
  ];

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{ background: "oklch(var(--surface))" }}
    >
      <div className="border-b" style={{ borderColor: "oklch(var(--border))" }}>
        <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center gap-6">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 flex-shrink-0"
            data-ocid="header.link"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(var(--orange)), oklch(var(--teal)))",
              }}
            >
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-lg text-foreground">
              Ani<span style={{ color: "oklch(var(--teal))" }}>Stream</span>
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="px-3 py-1.5 text-sm font-medium rounded-md transition-colors"
                style={{ color: "oklch(var(--text-secondary))" }}
                activeProps={{ style: { color: "oklch(var(--orange))" } }}
                data-ocid="header.link"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right utilities */}
          <div className="flex items-center gap-2 ml-auto">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <Input
                  autoFocus
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search anime..."
                  className="w-48 h-8 text-sm"
                  style={{
                    background: "oklch(var(--input))",
                    borderColor: "oklch(var(--border))",
                  }}
                  data-ocid="header.search_input"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchTerm("");
                  }}
                >
                  <X size={16} />
                </Button>
              </form>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setSearchOpen(true)}
                data-ocid="header.button"
              >
                <Search size={16} />
              </Button>
            )}

            {isAdmin && (
              <Link to="/admin" data-ocid="header.link">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  title="Admin"
                >
                  <Shield size={16} style={{ color: "oklch(var(--orange))" }} />
                </Button>
              </Link>
            )}

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8 cursor-pointer" onClick={handleAuth}>
                  <AvatarFallback
                    style={{
                      background: "oklch(var(--orange) / 0.2)",
                      color: "oklch(var(--orange))",
                    }}
                  >
                    {identity
                      .getPrincipal()
                      .toString()
                      .slice(0, 2)
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleAuth}
                disabled={loginStatus === "logging-in"}
                className="text-sm"
                style={{ color: "oklch(var(--text-secondary))" }}
                data-ocid="header.button"
              >
                <LogIn size={14} className="mr-1" />
                {loginStatus === "logging-in" ? "Signing in..." : "Sign In"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
