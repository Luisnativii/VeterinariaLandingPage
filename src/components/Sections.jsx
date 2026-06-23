import React from "react";
import {
  ArrowRight,
  Award,
  Bone,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  Facebook,
  HeartPulse,
  Instagram,
  MapPin,
  Navigation,
  PawPrint,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
  UserRoundCheck,
  WandSparkles
} from "lucide-react";
import { useState } from "react";
import {
  faqs,
  images,
  mapUrl,
  PHONE_APPOINTMENTS,
  PHONE_PRIMARY,
  services,
  specialties,
  stats,
  testimonials,
  values,
  whatsappUrl
} from "../data";

const serviceIcons = [Stethoscope, Syringe, HeartPulse, ShieldCheck, Award, WandSparkles, Bone, UserRoundCheck];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-foreground-950 text-white">
      <img src={images.hero} alt="La Casa del Perro - Atención veterinaria profesional" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-foreground-950/60 to-transparent" />

      <div className="container-page relative z-10 flex min-h-screen items-center pb-16 pt-32">
        <div className="max-w-4xl animate-fade-in-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-accent-400" />
            Hospital Veterinario 24/7
          </div>
          <h1 className="font-heading text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            La salud y felicidad de tu mascota es nuestra prioridad
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-xl">
            Hospital Veterinario comprometido con la salud y felicidad de tu mascota. Atención profesional, accesible y con amor.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-primary">
              <CalendarCheck size={18} />
              Agendar cita
            </a>
            <a href={`tel:${PHONE_PRIMARY}`} className="btn-secondary">
              <Phone size={18} />
              Llamar ahora
            </a>
            <a href="#sucursales" className="btn-secondary">
              <Navigation size={18} />
              Ver ubicación
            </a>
          </div>

          <div className="mt-12 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <div className="font-heading text-3xl font-bold">{stat.value}</div>
                <div className="mt-1 text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="nosotros" className="section-pad bg-background-50">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <img src={images.about} alt="Veterinaria examinando a una mascota" className="aspect-[4/5] w-full rounded-2xl object-cover shadow-soft" />
          <div className="absolute -bottom-6 left-5 right-5 rounded-2xl bg-white p-6 shadow-soft md:left-auto md:w-80">
            <div className="flex items-center gap-2 text-secondary-600">
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} />
            </div>
            <p className="mt-3 text-sm font-semibold text-foreground-700">3.8/5 basado en +260 opiniones</p>
          </div>
        </div>

        <div className="pt-8 lg:pt-0">
          <span className="eyebrow text-primary-500">Sobre Nosotros</span>
          <h2 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
            Más de una década cuidando a quienes forman parte de tu familia
          </h2>
          <p className="mt-5 leading-relaxed text-foreground-600">
            En La Casa del Perro acompañamos a las familias de Apopa y la zona norte de San Salvador con servicios veterinarios integrales para perros y gatos, combinando experiencia, trato cercano y atención responsable.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {["Vacunación segura", "Estética canina", "Atención profesional", "Cuidado preventivo"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-100 text-accent-700">
                  <Check size={18} />
                </div>
                <span className="text-sm font-bold text-foreground-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="servicios" className="section-pad bg-background-100">
      <div className="container-page">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="eyebrow text-primary-500">Nuestros Servicios</span>
          <h2 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
            Servicios para tus mascotas
          </h2>
          <p className="mt-4 text-foreground-600">
            Ofrecemos una amplia gama de servicios veterinarios con atención personalizada y equipo de última generación.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <article
                key={service.title}
                className="group rounded-2xl border border-background-200/70 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-500/30 hover:shadow-soft"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 transition-all duration-300 group-hover:bg-primary-500 group-hover:text-white">
                  <Icon size={22} />
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground-950">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground-600">{service.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Specialties() {
  return (
    <section id="especialidades" className="section-pad bg-foreground-950 text-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <span className="eyebrow text-secondary-500">Especialidades</span>
          <h2 className="font-heading text-3xl font-bold leading-tight md:text-5xl">Expertise en cada área del cuidado animal</h2>
          <p className="mt-5 leading-relaxed text-white/70">
            Nuestro equipo cuenta con formación especializada en diversas áreas de la medicina veterinaria para ofrecer la mejor atención posible.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {specialties.map((specialty) => (
            <div key={specialty} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-5 transition-colors hover:bg-white/15">
              <PawPrint className="text-accent-400" size={20} />
              <span className="font-heading text-lg font-bold">{specialty}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="opiniones" className="section-pad bg-background-50">
      <div className="container-page">
        <div className="mb-12 text-center">
          <span className="eyebrow text-secondary-600">Opiniones</span>
          <h2 className="font-heading text-3xl font-bold md:text-5xl">Lo que dicen nuestros clientes</h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="overflow-hidden rounded-2xl bg-foreground-950 text-white">
            <img src={images.testimonial} alt="La Casa del Perro - Paciente satisfecho" className="h-72 w-full object-cover" />
            <div className="p-8">
              <div className="font-heading text-5xl font-bold">3.8 <span className="text-xl text-white/50">/ 5</span></div>
              <p className="mt-2 text-white/70">Basado en +260 opiniones</p>
              <div className="mt-5 inline-flex rounded-full bg-primary-500 px-4 py-2 text-sm font-bold">Destacado</div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {testimonials.map((item) => (
              <blockquote key={item.name} className="rounded-2xl border border-background-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <div className="mb-4 flex gap-1 text-secondary-500">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-foreground-600">"{item.text}"</p>
                <footer className="mt-5 font-heading font-bold text-foreground-950">{item.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const labels = ["Recuperación de Pacientes", "Jornadas de Vacunación", "Transformaciones Estéticas", "Casos Especiales"];

  return (
    <section id="galeria" className="section-pad bg-background-100">
      <div className="container-page">
        <div className="mb-14 text-center">
          <span className="eyebrow text-accent-600">Galería</span>
          <h2 className="font-heading text-3xl font-bold md:text-5xl">Conoce nuestras instalaciones</h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground-600">
            Un vistazo a nuestro espacio de trabajo y a los pacientes que nos llenan de orgullo.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {images.gallery.map((src, index) => (
            <figure key={src} className="group relative overflow-hidden rounded-2xl">
              <img src={src} alt={`La Casa del Perro - ${labels[index]}`} className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 pt-16 font-heading text-lg font-bold text-white">
                {labels[index]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VisionValues() {
  return (
    <section className="section-pad bg-background-50">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <img src={images.team} alt="La Casa del Perro - Nuestro Equipo" className="mb-8 aspect-[4/3] w-full rounded-2xl object-cover shadow-soft" />
          <div className="space-y-8">
            <div>
              <span className="eyebrow text-primary-500">Nuestra Visión</span>
              <h3 className="font-heading text-2xl font-bold md:text-3xl">Ser la clínica veterinaria más confiable de El Salvador</h3>
              <p className="mt-3 leading-relaxed text-foreground-600">
                Aspiramos a ser un referente de excelencia veterinaria en todo el país.
              </p>
            </div>
            <div>
              <span className="eyebrow text-primary-500">Nuestra Misión</span>
              <h3 className="font-heading text-2xl font-bold md:text-3xl">Acompañar a cada familia en el cuidado de su mascota</h3>
              <p className="mt-3 leading-relaxed text-foreground-600">
                Brindar servicios veterinarios integrales que contribuyan a una vida más saludable y feliz para cada mascota, acompañando a sus familias con atención profesional, cercana y accesible.
              </p>
            </div>
          </div>
        </div>
        <div>
          <span className="eyebrow text-secondary-600">Nuestros Valores</span>
          <h3 className="font-heading text-2xl font-bold md:text-3xl">Lo que nos define cada día</h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <article key={value.title} className="group rounded-2xl border border-transparent bg-white p-5 transition-colors hover:border-secondary-500/30 hover:bg-secondary-50">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-100 text-secondary-600 transition-colors group-hover:bg-secondary-500 group-hover:text-white">
                  <Sparkles size={18} />
                </div>
                <h4 className="font-heading font-bold">{value.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-foreground-600">{value.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section id="sucursales" className="section-pad bg-background-50">
      <div className="container-page">
        <div className="mb-14 text-center">
          <span className="eyebrow text-primary-500">Sucursales</span>
          <h2 className="font-heading text-3xl font-bold md:text-5xl">
            Encuéntranos en <span className="text-primary-500">Apopa</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground-600">
            Nuestra sede principal está estratégicamente ubicada para atender a toda la zona norte de San Salvador.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-background-200/70 bg-white p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500 text-white">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold">Apopa - Principal</h3>
                <span className="rounded-full bg-accent-100 px-2 py-1 text-xs font-bold text-accent-700">Sede Central</span>
              </div>
            </div>
            <div className="space-y-4 text-sm text-foreground-700">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 text-foreground-400" size={18} />
                4ª Calle Oriente #14 y Troncal del Norte, frente a nueva Maxidespensa, arriba de Colegio Pellecier, Apopa, San Salvador, El Salvador.
              </p>
              <a href={`tel:${PHONE_PRIMARY}`} className="flex items-center gap-3 transition-colors hover:text-primary-500">
                <Phone className="text-foreground-400" size={18} />
                2214-7062
              </a>
              <a href={`tel:${PHONE_APPOINTMENTS}`} className="flex items-center gap-3 transition-colors hover:text-primary-500">
                <Phone className="text-foreground-400" size={18} />
                7116-2267 (Citas y vacunación)
              </a>
              <p className="flex items-center gap-3">
                <Clock className="text-foreground-400" size={18} />
                Lunes a Sábado · 8:00 AM - 6:00 PM
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://maps.google.com/?q=La+Casa+del+Perro+Apopa+San+Salvador+El+Salvador" target="_blank" rel="noreferrer" className="btn-primary px-5 py-2.5">
                <Navigation size={16} />
                Cómo llegar
              </a>
              <a href={`tel:${PHONE_PRIMARY}`} className="btn-outline">
                <Phone size={16} />
                Llamar
              </a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-accent-600">
                <CalendarCheck size={16} />
                WhatsApp
              </a>
            </div>
          </div>
          <div className="min-h-[350px] overflow-hidden rounded-2xl border border-background-200/70">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              className="min-h-[350px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de La Casa del Perro en Apopa"
            />
          </div>
        </div>
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-background-100 px-5 py-3 text-sm text-foreground-600">
            <MapPin size={16} />
            ¿Nuevas sucursales próximamente? Pronto más ubicaciones para servirte mejor.
          </div>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="section-pad bg-background-100">
      <div className="container-page max-w-3xl">
        <div className="mb-12 text-center">
          <span className="eyebrow text-accent-600">FAQ</span>
          <h2 className="font-heading text-3xl font-bold md:text-5xl">Preguntas Frecuentes</h2>
          <p className="mt-4 text-foreground-600">Respuestas a las dudas más comunes de nuestros clientes.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={faq.q} className="overflow-hidden rounded-xl border border-background-200/70 bg-white">
              <button
                className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-background-50"
                onClick={() => setActive(active === index ? null : index)}
              >
                <span className="pr-4 font-heading font-bold">{faq.q}</span>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${active === index ? "rotate-180 bg-primary-500 text-white" : "bg-background-100 text-foreground-500"}`}>
                  <ChevronDown size={16} />
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${active === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                <p className="px-5 pb-5 text-sm leading-relaxed text-foreground-600">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contacto" className="section-pad bg-background-50">
      <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <span className="eyebrow text-primary-500">Contacto</span>
          <h2 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
            Solicita tu <span className="text-primary-500">cita</span>
          </h2>
          <p className="mt-5 leading-relaxed text-foreground-600">
            Escríbenos por WhatsApp para coordinar la atención de tu mascota. También puedes llamarnos directamente.
          </p>
          <div className="mt-8 space-y-5">
            <ContactRow icon={Phone} label="Teléfono Principal" value="2214-7062" href={`tel:${PHONE_PRIMARY}`} color="primary" />
            <ContactRow icon={CalendarCheck} label="Citas y Vacunación" value="7116-2267" href={whatsappUrl} color="accent" external />
            <ContactRow icon={Clock} label="Horario" value="Lunes a Sábado · 8:00 AM - 6:00 PM" color="secondary" />
            <ContactRow icon={MapPin} label="Dirección" value="4ª Calle Oriente #14, Apopa, San Salvador" />
          </div>
        </div>

        <div className="rounded-2xl border border-background-200/70 bg-white p-8 shadow-soft">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent-100 text-accent-700">
              <PawPrint size={30} />
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold">Agenda por WhatsApp</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-600">
                El botón abrirá WhatsApp con el mensaje prellenado: "Hola, quiero agendar una cita para mi mascota".
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-primary bg-accent-500 hover:bg-accent-600">
              <CalendarCheck size={18} />
              Agendar cita
            </a>
            <a href={`tel:${PHONE_PRIMARY}`} className="btn-outline py-3">
              <Phone size={18} />
              Llamar ahora
            </a>
          </div>
          <div className="mt-6 rounded-2xl bg-background-100 p-5 text-sm leading-relaxed text-foreground-600">
            Para consultas generales y vacunación, recomendamos agendar cita para reducir el tiempo de espera.
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, value, href, color = "neutral", external }) {
  const palette = {
    primary: "bg-primary-100 text-primary-600",
    accent: "bg-accent-100 text-accent-700",
    secondary: "bg-secondary-100 text-secondary-600",
    neutral: "bg-background-200 text-foreground-600"
  };
  const content = (
    <>
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${palette[color]}`}>
        <Icon size={21} />
      </div>
      <div>
        <div className="text-sm font-bold text-foreground-950">{label}</div>
        <div className="text-sm text-foreground-600">{value}</div>
      </div>
    </>
  );

  if (href) {
    return (
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="flex items-center gap-4 transition-colors hover:text-primary-500">
        {content}
      </a>
    );
  }

  return <div className="flex items-center gap-4">{content}</div>;
}

export function Footer() {
  return (
    <footer className="bg-foreground-950 py-12 text-white">
      <div className="container-page grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-heading text-2xl font-bold">La Casa del Perro</div>
          <div className="mt-1 text-sm uppercase tracking-widest text-white/50">Hospital Veterinario</div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
            Hospital Veterinario comprometido con la salud y felicidad de tu mascota. Atención profesional, accesible y con amor.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-bold">Enlaces</h4>
          <div className="mt-4 space-y-2 text-sm text-white/70">
            <a href="#nosotros" className="block hover:text-white">Sobre Nosotros</a>
            <a href="#galeria" className="block hover:text-white">Galería</a>
            <a href="#opiniones" className="block hover:text-white">Opiniones</a>
            <a href="#faq" className="block hover:text-white">Preguntas Frecuentes</a>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-bold">Contacto</h4>
          <div className="mt-4 space-y-2 text-sm text-white/70">
            <p>4ª Calle Oriente #14, Apopa, San Salvador</p>
            <a href={`tel:${PHONE_PRIMARY}`} className="block hover:text-white">2214-7062</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="block hover:text-white">7116-2267</a>
            <div className="flex gap-3 pt-3">
              <a href="https://facebook.com" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                <Facebook size={17} />
              </a>
              <a href="https://instagram.com" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                <Instagram size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6 text-xs text-white/40">
        © 2026 La Casa del Perro. Política de Privacidad · Términos y Condiciones
      </div>
    </footer>
  );
}
