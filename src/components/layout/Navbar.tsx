"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useMemo } from "react";
import { useAuth } from "@/features/auth/context";
import { env } from "@/env";
import { Button } from "@/components/ui/button";
import {
  Menu,
  LogOut,
  X,
  Loader2,
  User as UserIcon,
  ChevronDown,
  Rocket,
} from "lucide-react";

const getImageUrl = (imagePath: string | undefined): string | undefined => {
  if (!imagePath) return undefined;
  if (imagePath.startsWith("http") || imagePath.startsWith("data:"))
    return imagePath;
  const baseUrl = env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
  return imagePath.startsWith("uploads/")
    ? `${baseUrl}/${imagePath}`
    : `${baseUrl}/uploads/${imagePath}`;
};

interface DropdownItem {
  label: string;
  href: string;
}

interface NavLink {
  href: string;
  label: string;
  hasDropdown: boolean;
  dropdownItems?: DropdownItem[];
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null);
  const { user, logout, isLoading } = useAuth();

  const displayImage = useMemo(() => {
    if (!user) return undefined;
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`profile-${user.email}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.image || user.image;
      }
    }
    return user.image;
  }, [user]);

  const navLinks: NavLink[] = [
    {
      href: "/company",
      label: "Company",
      hasDropdown: true,
      dropdownItems: [
        { label: "About Us", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Our Team", href: "/team" },
      ],
    },
    {
      href: "/features",
      label: "Features",
      hasDropdown: true,
      dropdownItems: [
        { label: "Analytics", href: "/features/analytics" },
        { label: "Automation", href: "/features/automation" },
        { label: "Integrations", href: "/features/integrations" },
      ],
    },
    { href: "/pricing", label: "Pricing", hasDropdown: false },
    {
      href: "/resources",
      label: "Resources",
      hasDropdown: true,
      dropdownItems: [
        { label: "Blog", href: "/blog" },
        { label: "Documentation", href: "/docs" },
        { label: "Guides", href: "/guides" },
      ],
    },
    {
      href: "/support",
      label: "Support",
      hasDropdown: true,
      dropdownItems: [
        { label: "Help Center", href: "/help" },
        { label: "Contact Us", href: "/contact" },
        { label: "FAQ", href: "/faq" },
      ],
    },
  ];

  const toggleMobileDropdown = (label: string) => {
    setActiveMobileDropdown(activeMobileDropdown === label ? null : label);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md py-4 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex h-14 items-center justify-between px-6 border border-gray-200/80 rounded-full bg-white shadow-sm">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900">
            <div className="bg-indigo-600 p-1.5 rounded-full text-white flex items-center justify-center">
              <Rocket className="h-4 w-4" />
            </div>
            <span>toxci</span>
          </Link>

          {/* Desktop Navigation Links with Dropdown */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group py-2">
                <Link
                  href={link.href}
                  className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown className="h-3.5 w-3.5 text-gray-400 group-hover:rotate-180 transition-transform duration-200" />
                  )}
                </Link>

                {/* Dropdown Menu */}
                {link.hasDropdown && link.dropdownItems && (
                  <div className="absolute top-full left-0 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                    {link.dropdownItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* User Actions & Auth */}
          <div className="flex items-center gap-3">
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
            ) : user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/profile"
                  className="relative h-8 w-8 rounded-full overflow-hidden border border-gray-200 bg-gray-50 flex items-center justify-center hover:ring-2 hover:ring-indigo-500 transition-all"
                >
                  {displayImage ? (
                    <Image
                      src={getImageUrl(displayImage)!}
                      alt="User Profile"
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <UserIcon className="h-4 w-4 text-gray-600" />
                  )}
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={logout}
                  className="text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full h-8 w-8 hidden sm:flex"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden sm:flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-indigo-600 px-3 py-1.5 transition-colors"
              >
                <UserIcon className="h-4 w-4" />
                <span>Login</span>
              </Link>
            )}

            {/* Main Action Button (Get a demo) */}
            <Button
              className="bg-slate-950 hover:bg-slate-800 text-white rounded-full font-medium px-5 h-9 text-xs transition-all shadow-sm"
              asChild
            >
              <Link href="/demo">Get a demo</Link>
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-1.5 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="lg:hidden mt-2 p-4 border border-gray-100 rounded-2xl bg-white shadow-lg space-y-3 animate-in slide-in-from-top-2 duration-200">
            <div className="grid gap-1">
              {navLinks.map((link) => (
                <div key={link.label} className="flex flex-col">
                  {link.hasDropdown ? (
                    <>
                      <button
                        onClick={() => toggleMobileDropdown(link.label)}
                        className="flex items-center justify-between font-medium p-2.5 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl text-gray-700 text-sm w-full text-left"
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${
                            activeMobileDropdown === link.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Mobile Submenu */}
                      {activeMobileDropdown === link.label && link.dropdownItems && (
                        <div className="pl-4 space-y-1 my-1">
                          {link.dropdownItems.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => setIsOpen(false)}
                              className="block p-2 text-xs font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-50 rounded-lg"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between font-medium p-2.5 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl text-gray-700 text-sm"
                    >
                      <span>{link.label}</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {!user && (
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 font-medium p-2.5 hover:bg-gray-100 rounded-xl text-gray-700 text-sm border border-gray-200"
              >
                <UserIcon className="h-4 w-4" /> Login
              </Link>
            )}

            {user && (
              <Button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                variant="destructive"
                className="w-full rounded-xl font-medium h-10 text-xs"
              >
                <LogOut className="h-4 w-4 mr-2" /> Logout
              </Button>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;