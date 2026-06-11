"use client";

import ScrollReveal from "./ScrollReveal";
import ServiceCard from "./ServiceCard";
import { SERVICES } from "@/lib/constants";

export default function ServicesSection() {
  return (
    <section
      id="servicos"
      className="bg-white py-20 lg:py-28"
      aria-label="Nossos Serviços"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="mx-auto mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Nossos Serviços
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Soluções completas em entregas para sua empresa
            </p>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-coopstar-500" />
          </div>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
