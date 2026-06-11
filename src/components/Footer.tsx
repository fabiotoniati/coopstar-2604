import { COMPANY } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-gray-100 bg-gray-50 py-8"
      role="contentinfo"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-gray-500">
            &copy; {year} {COMPANY.name} — Todos os direitos reservados.
          </p>
          <p className="text-sm text-gray-400">
            Desenvolvido por{" "}
            <a
              href="http://www.estudiocriarte.com.br/promohotsite"
              target="_blank"
              rel="noopener noreferrer"
              className="text-coopstar-500 transition-colors hover:text-coopstar-600"
            >
              Estudio Criarte
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
