import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import MapEmbed from "./MapEmbed";

const contactItems = [
  {
    icon: MapPin,
    label: "Endereço",
    value: COMPANY.address,
  },
  {
    icon: Phone,
    label: "Telefones",
    value: `${COMPANY.phone} / ${COMPANY.phone2}`,
    href: `tel:${COMPANY.phone.replace(/\D/g, "")}`,
  },
  {
    icon: Mail,
    label: "E-mail",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
  },
  {
    icon: Clock,
    label: "Horário",
    value: COMPANY.workingHours,
  },
];

export default function LocationInfo() {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {contactItems.map((item) => {
          const Tag = item.href ? "a" : "div";
          return (
            <Tag
              key={item.label}
              href={item.href as string | undefined}
              className={`flex items-start gap-3 ${item.href ? "transition-colors hover:text-coopstar-500" : ""}`}
            >
              <div className="rounded-lg bg-coopstar-50 p-2.5">
                <item.icon className="h-5 w-5 text-coopstar-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {item.label}
                </p>
                <p className="font-medium text-gray-900">{item.value}</p>
              </div>
            </Tag>
          );
        })}
      </div>

      <MapEmbed />
    </div>
  );
}
