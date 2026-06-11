import { MapPin, Phone, Clock } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export default function Header() {
  return (
    <header className="bg-coopstar-700 text-white" role="banner">
      <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-3 sm:flex-row sm:gap-0">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 shrink-0 text-coopstar-300" />
          <span className="text-coopstar-100">{COMPANY.address}</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={`tel:${COMPANY.phone.replace(/\D/g, "")}`}
            className="flex items-center gap-2 text-sm transition-colors hover:text-coopstar-200"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span>{COMPANY.phone}</span>
          </a>
          <div className="hidden items-center gap-2 text-sm sm:flex">
            <Clock className="h-4 w-4 shrink-0 text-coopstar-300" />
            <span className="text-coopstar-100">24h • Seg a Seg</span>
          </div>
        </div>
      </div>
    </header>
  );
}
