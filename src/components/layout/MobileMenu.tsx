"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  ChevronDown,
  LogOut,
  LayoutDashboard
} from "lucide-react";

interface MobileMenuProps {
  user?: {
    name?: string | null;
    email?: string | null;
    role?: string;
  };
  handleSignOut: () => Promise<void>;
}

export default function MobileMenu({ user, handleSignOut }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  // Lock body scrolling when the menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setOpenSection(null);
  };

  return (
    <div className="lg:hidden flex items-center z-50">
      {/* Hamburger Trigger - Styled with 48px touch-friendly target size */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-3 -mr-3 text-slate-600 hover:text-pink-700 transition-colors cursor-pointer rounded-lg focus:outline-none"
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Redesigned Full-screen Mobile Menu Drawer */}
      <div
        className={`fixed inset-x-0 top-0 bottom-0 z-[100] w-full h-[100dvh] border-0 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-lg transition-all duration-300 flex flex-col justify-between ${isOpen ? "translate-x-0 opacity-100 visible" : "translate-x-full opacity-0 invisible"
          }`}
        style={{ backgroundColor: "#ffffff", color: "#1e191c" }}
      >
        <div className="flex flex-col h-full justify-between">

          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b shrink-0" style={{ borderColor: "var(--color-pink-100)" }}>
            <Link href="/" onClick={closeMenu} className="flex items-center gap-1.5">
              <Image
                src="/logo.png"
                alt="Cancer Mukt Bharat Abhiyan Logo"
                width={40}
                height={40}
                className="h-8 w-8 object-contain"
              />
              <span className="font-heading flex flex-col leading-[1.1] text-sm font-bold tracking-tight">
                <span className="text-primary">Cancer Mukt</span>
                <span className="text-slate-900">Bharat Abhiyan</span>
              </span>
            </Link>

            {/* Close Button - fixed/absolute top-right with 44px+ touch-friendly target */}
            <button
              onClick={closeMenu}
              className="p-3 -mr-3 text-slate-500 hover:text-primary transition-colors cursor-pointer rounded-lg focus:outline-none"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation Links Scroll Container */}
          <nav className="flex-1 overflow-y-auto py-6 pr-1 space-y-5 my-2 no-scrollbar">
            {/* Home */}
            <Link
              href="/"
              onClick={closeMenu}
              className="block text-base font-medium py-2.5 transition-colors border-b"
              style={{ color: "#334155", borderColor: "var(--color-pink-100)" }}
            >
              Home
            </Link>
            <Link
              href="/webinars"
              onClick={closeMenu}
              className="block rounded-xl bg-pink-600 px-4 py-3 text-center text-base font-bold text-white shadow-sm animate-pulse motion-reduce:animate-none"
            >
              Join Webinar
            </Link>

            {/* Campaign Section */}
            <div>
              <div className="flex items-center justify-between border-b" style={{ borderColor: "var(--color-pink-100)" }}>
                <button
                  type="button"
                  onClick={() => toggleSection("campaign")}
                  className="block flex-1 py-2.5 text-base font-medium text-left"
                  style={{ color: "#334155" }}
                >
                  Campaign
                </button>
                <button
                  type="button"
                  onClick={() => toggleSection("campaign")}
                  aria-label="Show campaign links"
                  aria-expanded={openSection === "campaign"}
                  className="p-2"
                >
                  <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${openSection === "campaign" ? "rotate-180 text-primary" : ""}`} />
                </button>
              </div>
              {openSection === "campaign" && (
                <div className="pl-4 mt-2 space-y-2 border-l-2 animate-in fade-in duration-200" style={{ borderColor: "var(--color-pink-300)" }}>
                  <Link href="/campaigns/education" onClick={closeMenu} className="block text-sm py-2 transition-colors font-medium text-slate-600 hover:text-pink-600">Education</Link>
                  <Link href="/campaigns/our-activities" onClick={closeMenu} className="block text-sm py-2 transition-colors font-medium text-slate-600 hover:text-pink-600">Our Activities</Link>
                  <Link href="/campaigns/membership" onClick={closeMenu} className="block text-sm py-2 transition-colors font-medium text-slate-600 hover:text-pink-600">Membership</Link>
                  <Link href="/campaigns/volunteers" onClick={closeMenu} className="block text-sm py-2 transition-colors font-medium text-slate-600 hover:text-pink-600">Volunteers</Link>
                </div>
              )}
            </div>

            {/* Care Section */}
            <div>
              <button
                onClick={() => toggleSection("care")}
                className="flex items-center justify-between w-full text-base font-medium py-2.5 text-left border-b cursor-pointer"
                style={{ color: "#334155", borderColor: "var(--color-pink-100)" }}
              >
                <span>Care</span>
                <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${openSection === "care" ? "rotate-180 text-primary" : ""}`} />
              </button>
              {openSection === "care" && (
                <div className="pl-4 mt-2 space-y-2 border-l-2 animate-in fade-in duration-200" style={{ borderColor: "var(--color-pink-300)" }}>
                  <Link href="/care/care-providers" onClick={closeMenu} className="block text-sm py-2 transition-colors font-medium text-slate-600 hover:text-pink-600">Care Providers</Link>
                  <Link href="/care/healthcare-professionals" onClick={closeMenu} className="block text-sm py-2 transition-colors font-medium text-slate-600 hover:text-pink-600">Healthcare Professionals</Link>
                  <Link href="/care/partner-organizations" onClick={closeMenu} className="block text-sm py-2 transition-colors font-medium text-slate-600 hover:text-pink-600">Partner Organizations</Link>
                </div>
              )}
            </div>

            {/* Cure Section */}
            <div>
              <button
                onClick={() => toggleSection("cure")}
                className="flex items-center justify-between w-full text-base font-medium py-2.5 text-left border-b cursor-pointer"
                style={{ color: "#334155", borderColor: "var(--color-pink-100)" }}
              >
                <span>Cure</span>
                <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${openSection === "cure" ? "rotate-180 text-primary" : ""}`} />
              </button>
              {openSection === "cure" && (
                <div className="pl-4 mt-2 space-y-2 border-l-2 animate-in fade-in duration-200" style={{ borderColor: "var(--color-pink-300)" }}>
                  <Link href="/diagnosis" onClick={closeMenu} className="block text-sm py-2 transition-colors font-medium text-slate-600 hover:text-pink-600">Diagnosis</Link>
                  <Link href="/treatment" onClick={closeMenu} className="block text-sm py-2 transition-colors font-medium text-slate-600 hover:text-pink-600">Treatment</Link>
                </div>
              )}
            </div>

            <Link
              href="https://support.khushicentre.in"
              onClick={closeMenu}
              className="block rounded-xl border border-pink-300 bg-pink-50/60 px-4 py-3 text-center text-base font-bold text-pink-700 transition-colors hover:bg-pink-100"
            >
              Support Us
            </Link>

            {/* About Us */}
            <Link
              href="/about"
              onClick={closeMenu}
              className="block text-base font-medium py-2.5 transition-colors border-b"
              style={{ color: "#334155", borderColor: "var(--color-pink-100)" }}
            >
              About Us
            </Link>

            {/* Contact Us */}
            <Link
              href="/contact"
              onClick={closeMenu}
              className="block text-base font-medium py-2.5 transition-colors border-b"
              style={{ color: "#334155", borderColor: "var(--color-pink-100)" }}
            >
              Contact Us
            </Link>
          </nav>

          {/* Footer Actions / User Session Info - shrink-0 */}
          <div className="pt-6 border-t bg-pink-50/60 rounded-2xl p-4 shrink-0" style={{ borderColor: "var(--color-pink-100)" }}>
            {user ? (
              <div className="space-y-4">
                <div className="flex flex-col bg-white rounded-xl p-3 border border-pink-100">
                  <span className="text-sm font-bold text-slate-900 truncate">{user.name || user.email}</span>
                  <span className="text-[11px] font-bold text-primary mt-0.5">{user.role}</span>
                </div>
                <div className="flex flex-col gap-2.5">
                  <Link href="/dashboard" onClick={closeMenu} className="w-full">
                    <Button variant="outline" className="w-full h-11 text-sm border-pink-200 text-slate-800 hover:text-primary hover:bg-pink-100 bg-white">
                      <LayoutDashboard className="h-4 w-4 mr-2 text-primary" /> Dashboard
                    </Button>
                  </Link>
                  <form action={async () => {
                    await handleSignOut();
                    closeMenu();
                  }} className="w-full m-0">
                    <Button type="submit" variant="destructive" className="w-full h-11 text-sm">
                      <LogOut className="h-4 w-4 mr-2" /> Sign Out
                    </Button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Link href="/login" onClick={closeMenu} className="flex-1 w-full">
                    <Button variant="ghost" className="w-full h-11 text-sm font-medium border rounded-lg hover:bg-pink-50" style={{ color: "#1e191c", borderColor: "var(--color-pink-200)", backgroundColor: "#ffffff" }}>
                      Login
                    </Button>
                  </Link>
                  <Link href="/register" onClick={closeMenu} className="flex-1 w-full">
                    <Button className="w-full h-11 text-sm bg-primary text-white font-medium hover:bg-pink-700 rounded-lg border-0 shadow-sm">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}