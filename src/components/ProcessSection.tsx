"use client";

import { Phone, Package, MapPin } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { PROCESS_STEPS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Phone,
  Package,
  MapPin,
};

export default function ProcessSection() {
  return (
    <section
      id="processo"
      className="bg-gray-50 py-20 lg:py-28"
      aria-label="Como Funciona"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="mx-auto mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Como Funciona
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Em apenas 3 passos simples sua entrega sai do papel
            </p>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-coopstar-500" />
          </div>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = iconMap[step.icon] || MapPin;
            return (
              <ScrollReveal key={step.step} delay={index * 0.15}>
                <div className="group relative rounded-2xl bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                  <div className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-coopstar-500 text-sm font-bold text-white">
                    {step.step}
                  </div>
                  <div className="mx-auto mb-4 mt-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-coopstar-50 text-coopstar-500 transition-colors group-hover:bg-coopstar-500 group-hover:text-white">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
