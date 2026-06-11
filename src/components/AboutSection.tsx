"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import { Shield, Target, Clock } from "lucide-react";

const highlights = [
  {
    icon: Clock,
    text: "Mais de 9 anos de mercado",
    color: "text-coopstar-500",
  },
  {
    icon: Target,
    text: "Atendimento em SP e Grande SP",
    color: "text-coopstar-500",
  },
  {
    icon: Shield,
    text: "Equipe especializada 24h",
    color: "text-coopstar-500",
  },
];

export default function AboutSection() {
  return (
    <section
      id="sobre"
      className="bg-white py-20 lg:py-28"
      aria-label="Quem Somos"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="mx-auto mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Quem Somos
            </h2>
            <div className="mx-auto h-1 w-20 rounded-full bg-coopstar-500" />
          </div>
        </ScrollReveal>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal delay={0.1}>
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-gray-600">
                A <strong className="text-coopstar-500">Coopstar Express</strong>{" "}
                é uma empresa especializada no serviço de entregas e coletas e
                já vem atuando há mais de nove anos no mercado. Oferecemos
                ótimos serviços e desempenhamos uma função importante para
                nossos clientes: agilizar os mais diversos serviços, tornando-nos
                uma empresa de destaque neste seguimento.
              </p>
              <p className="text-lg leading-relaxed text-gray-600">
                Atendemos em São Paulo (Capital) e Grande São Paulo, com uma
                equipe especializada para suprir a necessidade e garantir o êxito
                de sua empresa.
              </p>
              <div className="space-y-3 pt-4">
                {highlights.map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="rounded-full bg-coopstar-50 p-2">
                      <item.icon className={`h-5 w-5 ${item.color}`} />
                    </div>
                    <span className="font-medium text-gray-700">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="relative">
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-coopstar-200" />
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600&q=80"
                  alt="Equipe Coopstar Express realizando entregas"
                  width={600}
                  height={450}
                  className="h-full w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
