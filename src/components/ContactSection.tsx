"use client";

import ScrollReveal from "./ScrollReveal";
import ContactForm from "./ContactForm";
import LocationInfo from "./LocationInfo";

export default function ContactSection() {
  return (
    <section
      id="contato"
      className="bg-white py-20 lg:py-28"
      aria-label="Contato e Localização"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="mx-auto mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Contato / Localização
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Solicite um orçamento ou tire suas dúvidas
            </p>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-coopstar-500" />
          </div>
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal delay={0.1}>
            <div>
              <h3 className="mb-6 text-xl font-bold text-gray-900">
                Envie sua mensagem
              </h3>
              <ContactForm />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <h3 className="mb-6 text-xl font-bold text-gray-900">
                Informações de Contato
              </h3>
              <LocationInfo />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
