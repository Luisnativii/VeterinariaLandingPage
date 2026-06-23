export const WHATSAPP_NUMBER = "50371162267";
export const PHONE_PRIMARY = "+50322147062";
export const PHONE_APPOINTMENTS = "+50371162267";
export const WHATSAPP_TEXT = "Hola, quiero agendar una cita para mi mascota";

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_TEXT
)}`;

export const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.5!2d-89.1798!3d13.8027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQ4JzA5LjciTiA4OcKwMTAnNDcuMyJX!5e0!3m2!1ses!2ssv!4v1689000000000!5m2!1ses!2ssv";

export const images = {
  hero:
    "https://images.pexels.com/photos/6235233/pexels-photo-6235233.jpeg?auto=compress&cs=tinysrgb&w=1800",
  about:
    "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1200&q=80",
  testimonial:
    "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
  team:
    "https://images.pexels.com/photos/6816865/pexels-photo-6816865.jpeg?auto=compress&cs=tinysrgb&w=1200",
  gallery: [
    "https://images.pexels.com/photos/4587973/pexels-photo-4587973.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=80",
    "https://images.pexels.com/photos/7474856/pexels-photo-7474856.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/5731866/pexels-photo-5731866.jpeg?auto=compress&cs=tinysrgb&w=900"
  ]
};

export const navItems = [
  { label: "Inicio", href: "#hero" },
  { label: "Servicios", href: "#servicios" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Galería", href: "#galeria" },
  { label: "Opiniones", href: "#opiniones" },
  { label: "Contacto", href: "#contacto" }
];

export const stats = [
  { value: "3.8/5", label: "Opiniones de clientes" },
  { value: "+260", label: "Mascotas atendidas" },
  { value: "+10", label: "Años de experiencia" }
];

export const services = [
  {
    title: "Consulta General",
    desc: "Diagnóstico completo y atención preventiva para mantener la salud óptima de tu mascota."
  },
  {
    title: "Vacunación",
    desc: "Planes completos de vacunación adaptados a la edad y necesidades de cada mascota."
  },
  {
    title: "Cirugías",
    desc: "Procedimientos quirúrgicos realizados por profesionales capacitados con equipo moderno."
  },
  {
    title: "Hospitalización",
    desc: "Monitoreo constante y cuidado especializado para mascotas que requieren atención continua."
  },
  {
    title: "Emergencias",
    desc: "Atención inmediata de casos urgentes cuando tu mascota más lo necesita."
  },
  {
    title: "Estética Canina",
    desc: "Baño, corte de pelo y limpieza profesional para que tu mascota luzca y se sienta bien."
  },
  {
    title: "Desparasitación",
    desc: "Protección completa contra parásitos internos y externos para toda la familia."
  },
  {
    title: "Certificados de Salud",
    desc: "Documentación oficial para viajes, trámites y requisitos especiales de tu mascota."
  }
];

export const specialties = [
  "Medicina Preventiva",
  "Medicina Interna",
  "Cirugía",
  "Dermatología",
  "Nutrición",
  "Control de Peso",
  "Atención Geriátrica",
  "Cuidado de Cachorros"
];

export const testimonials = [
  {
    name: "María Elena R.",
    text: "Excelente atención, trataron a mi perrita con mucho cariño y explicaron cada paso del tratamiento."
  },
  {
    name: "Carlos M.",
    text: "Muy profesionales. Me ayudaron con una emergencia y el seguimiento fue claro y cercano."
  },
  {
    name: "Ana Lucía G.",
    text: "La estética canina quedó preciosa. Mi mascota salió tranquila, limpia y feliz."
  },
  {
    name: "José David H.",
    text: "Buena ubicación, horarios convenientes y personal amable. Recomendado para vacunas."
  }
];

export const values = [
  {
    title: "Amor por los Animales",
    desc: "Cada mascota es tratada con el mismo cariño y respeto que si fuera nuestra."
  },
  {
    title: "Responsabilidad",
    desc: "Asumimos el compromiso de cuidar la salud de cada paciente con seriedad."
  },
  {
    title: "Honestidad",
    desc: "Comunicación transparente sobre diagnósticos, tratamientos y costos."
  },
  {
    title: "Profesionalismo",
    desc: "Formación continua y actualización constante en medicina veterinaria."
  },
  {
    title: "Empatía",
    desc: "Entendemos el vínculo especial entre las familias y sus mascotas."
  },
  {
    title: "Innovación",
    desc: "Incorporamos tecnología y técnicas modernas para mejor atención."
  }
];

export const faqs = [
  {
    q: "¿Atienden emergencias?",
    a: "Sí, atendemos emergencias durante nuestro horario de atención de lunes a sábado. Contamos con personal capacitado y equipo necesario para manejar casos urgentes. Si tu mascota presenta una emergencia, te recomendamos llamarnos al 2214-7062 antes de llegar para que podamos prepararnos para recibirte."
  },
  {
    q: "¿Necesito cita previa?",
    a: "Para consultas generales y vacunación, recomendamos agendar cita para reducir el tiempo de espera. Puedes solicitarla por WhatsApp al 7116-2267. Para estética canina, es necesario programar con anticipación."
  },
  {
    q: "¿Qué vacunas ofrecen?",
    a: "Ofrecemos planes completos de vacunación que incluyen vacuna quíntuple, antirrábica, bordetella, leptospirosis y refuerzos anuales. También contamos con vacunas específicas según la edad, estilo de vida y necesidades de tu mascota."
  },
  {
    q: "¿Realizan cirugías?",
    a: "Sí, realizamos diversos procedimientos quirúrgicos incluyendo esterilización, cirugía de tejidos blandos, procedimientos ortopédicos y cirugías de emergencia."
  },
  {
    q: "¿Atienden gatos?",
    a: "¡Por supuesto! Aunque nos llamamos La Casa del Perro, amamos y atendemos a todas las mascotas. Contamos con experiencia en medicina felina y espacio dedicado para que los gatos se sientan cómodos durante su visita."
  },
  {
    q: "¿Aceptan pagos con tarjeta?",
    a: "Sí, aceptamos pagos con tarjetas de débito y crédito. También aceptamos transferencias bancarias y pagos en efectivo. Pregunta por nuestras opciones de pago al programar tu cita."
  }
];
