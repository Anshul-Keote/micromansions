import { site } from "@/lib/site";
import { WhatsApp } from "@/components/icons";

export function WhatsAppFloat() {
  return (
    <a
      href={site.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-0 overflow-hidden rounded-full bg-[#1f8a4c] py-3.5 pl-4 pr-4 text-cream-soft shadow-[0_14px_34px_-12px_rgba(31,138,76,0.75)] transition-all duration-300 hover:pr-5"
    >
      <WhatsApp className="text-2xl" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:ml-2 group-hover:max-w-[140px]">
        Chat with us
      </span>
    </a>
  );
}
