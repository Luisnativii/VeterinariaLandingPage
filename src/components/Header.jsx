import React from "react";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { navItems, PHONE_PRIMARY, whatsappUrl } from "../data";

export default function Header({ isMenuOpen, setIsMenuOpen }) {
  const onNavClick = () => setIsMenuOpen(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-foreground-950/70 backdrop-blur-md">
      <nav className="container-page flex h-20 items-center justify-between text-white">
        <a href="#hero" className="flex items-center gap-3" onClick={onNavClick}>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500 font-heading text-xl font-bold">
            CP
          </div>
          <div>
            <div className="font-heading text-xl font-bold leading-none">La Casa del Perro</div>
            <div className="mt-1 text-[11px] font-medium uppercase tracking-widest text-white/60">
              Hospital Veterinario
            </div>
          </div>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href={`tel:${PHONE_PRIMARY}`} className="btn-secondary px-4 py-2.5">
            <Phone size={16} />
            Llamar ahora
          </a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-primary px-4 py-2.5">
            <CalendarCheck size={16} />
            Agendar cita
          </a>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 md:hidden"
          onClick={() => setIsMenuOpen((value) => !value)}
          aria-label="Abrir menú"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden bg-foreground-950/95 transition-all duration-300 ${
          isMenuOpen ? "max-h-[440px] border-t border-white/10" : "max-h-0"
        }`}
      >
        <div className="container-page flex flex-col gap-2 py-5 text-white">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onNavClick}
              className="rounded-xl px-3 py-3 text-sm font-semibold text-white/85 hover:bg-white/10"
            >
              {item.label}
            </a>
          ))}
          <div className="grid grid-cols-1 gap-3 pt-3">
            <a href={`tel:${PHONE_PRIMARY}`} className="btn-secondary" onClick={onNavClick}>
              <Phone size={16} />
              Llamar ahora
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-primary" onClick={onNavClick}>
              <CalendarCheck size={16} />
              Agendar cita
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
