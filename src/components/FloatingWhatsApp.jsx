import React from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "../data";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Agendar cita por WhatsApp"
      className="fixed bottom-6 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-accent-600 md:bottom-8 md:right-8"
    >
      <MessageCircle size={28} />
    </a>
  );
}
