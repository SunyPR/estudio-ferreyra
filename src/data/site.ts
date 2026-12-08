/**
 * Datos de ejercicio. Ficticios (no están en las notas del cliente):
 * dirección, horario, teléfono, WhatsApp, email y las dos matrículas.
 * El visitante los ve como datos reales. Se cambian solo en este archivo.
 * El equipo de 3 personas no se nombra: el diseño no pide nombres.
 */

export const SITE = {
  name: "Estudio Ferreyra",
  title: "Estudio Ferreyra — Contabilidad clara en Córdoba",
  description:
    "Estudio contable en Córdoba, de la Cra. Marina Ferreyra y el Cr. Diego López. Presencial y por videollamada, en todo el país. Primera consulta por formulario o WhatsApp.",
  positioning: "Estudio contable en Córdoba. Presencial y online, en todo el país.",
} as const;

export const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#estudio", label: "El estudio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#acompanan", label: "A quién acompañan" },
  { href: "#modalidad", label: "Presencial y online" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const CONTACT = {
  // Ficticia. Duarte Quirós existe en Córdoba; el número 1234 no es el del estudio.
  address: "Av. Duarte Quirós 1234, Centro, Córdoba",
  // Ficticio.
  hours: "Lunes a viernes, de 9 a 18 h",
  // Ficticio. El 555 marca que no es una línea real.
  phoneDisplay: "+54 9 351 555 0142",
  phoneHref: "tel:+5493515550142",
  whatsappNumber: "5493515550142",
  whatsappDisplay: "+54 9 351 555 0142",
  // Ficticio. El dominio no es del estudio.
  email: "contacto@estudioferreyra.com.ar",
  whatsappHello: "Hola, quiero hacer una consulta a Estudio Ferreyra.",
} as const;

export const PARTNERS = {
  // El nombre del consejo no está en las notas: es el de Córdoba, donde está la oficina.
  council: "Consejo Profesional de Ciencias Económicas de Córdoba",
  years: 15,
  teamExtra: 3,
  marina: {
    name: "Cra. Marina Ferreyra",
    role: "Socia",
    // Ficticia. No es una matrícula real.
    matricula: "21.482",
    image: "/images/marina.webp",
    alt: "Retrato de la Cra. Marina Ferreyra",
    width: 864,
    height: 1152,
  },
  diego: {
    name: "Cr. Diego López",
    role: "Socio",
    // Ficticia. No es una matrícula real.
    matricula: "21.907",
    image: "/images/diego.webp",
    alt: "Retrato del Cr. Diego López",
    width: 864,
    height: 1152,
  },
} as const;

export const IMAGES = {
  oficina: {
    src: "/images/oficina.webp",
    alt: "Sala de reuniones de una oficina comercial, con luz de tarde",
    width: 864,
    height: 1152,
  },
  videollamada: {
    src: "/images/videollamada.webp",
    alt: "Persona en una videollamada desde una laptop",
    width: 1152,
    height: 864,
  },
} as const;

/** Valores que entiende el armado del mensaje. Si los cambiás, actualizá el formulario. */
export const MEDIOS = ["WhatsApp", "Email"] as const;
export const SITUACIONES = ["Tengo actividad", "Voy a empezar"] as const;
export const ACTIVIDADES = ["Monotributista", "Pyme", "Emprendimiento nuevo", "Otro"] as const;
export const MODALIDADES = ["Presencial en Córdoba", "Videollamada"] as const;
