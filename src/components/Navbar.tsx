"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAV_ITEMS, COMPANY } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 border-b border-coopstar-100/20 bg-white/80 backdrop-blur-lg"
      role="navigation"
      aria-label="Navegação principal"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a
          href="#"
          className="flex items-center gap-2 text-lg font-bold text-coopstar-500"
        >
          <span className="h-8 w-8 rounded-lg bg-coopstar-500 flex items-center justify-center text-white text-sm font-bold">
            C
          </span>
          Coopstar Express
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-coopstar-500"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`tel:${COMPANY.phone.replace(/\D/g, "")}`}
            className="flex items-center gap-2 rounded-full bg-coopstar-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-coopstar-600"
          >
            <Phone className="h-4 w-4" />
            {COMPANY.phone}
          </a>
        </div>

        <button
          className="flex items-center gap-2 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-gray-100 bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-coopstar-50 hover:text-coopstar-500"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`tel:${COMPANY.phone.replace(/\D/g, "")}`}
                className="flex items-center gap-2 rounded-lg bg-coopstar-500 px-3 py-2 text-sm font-semibold text-white"
                onClick={() => setIsOpen(false)}
              >
                <Phone className="h-4 w-4" />
                {COMPANY.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
