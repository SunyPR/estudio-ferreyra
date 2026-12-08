export type ConsultaInput = {
  nombre: string;
  medio: string;
  necesidad: string;
  situacion: string;
  actividad: string;
  modalidad: string;
  mensaje: string;
};

export type ConsultaErrors = Partial<Record<keyof ConsultaInput, string>>;

export type ConsultaOptions = {
  medios: readonly string[];
  necesidades: readonly string[];
  situaciones: readonly string[];
  actividades: readonly string[];
  modalidades: readonly string[];
};

function allowed(value: string, options: readonly string[]): boolean {
  return options.includes(value);
}

export function validateConsulta(input: ConsultaInput, options: ConsultaOptions): ConsultaErrors {
  const errors: ConsultaErrors = {};
  const nombre = input.nombre.trim();
  if (nombre.length < 2) errors.nombre = "Escribí tu nombre.";
  else if (nombre.length > 80) errors.nombre = "El nombre es demasiado largo.";
  if (!allowed(input.medio, options.medios)) errors.medio = "Elegí WhatsApp o email.";
  if (!allowed(input.necesidad, options.necesidades)) errors.necesidad = "Contanos qué necesitás.";
  if (!allowed(input.situacion, options.situaciones)) errors.situacion = "Contanos si ya tenés actividad.";
  if (!allowed(input.actividad, options.actividades)) errors.actividad = "Elegí el tipo de actividad.";
  if (!allowed(input.modalidad, options.modalidades)) errors.modalidad = "Elegí cómo preferís reunirte.";
  if (input.mensaje.trim().length > 500) errors.mensaje = "El mensaje puede tener hasta 500 caracteres.";
  return errors;
}

export function formatConsulta(input: ConsultaInput): string {
  const lines = [
    "Consulta para Estudio Ferreyra",
    "",
    `Nombre: ${input.nombre.trim()}`,
    `Medio preferido: ${input.medio}`,
    `Qué necesita: ${input.necesidad}`,
    `Situación: ${input.situacion}`,
    `Tipo de actividad: ${input.actividad}`,
    `Modalidad: ${input.modalidad}`,
  ];
  const mensaje = input.mensaje.trim();
  if (mensaje) lines.push(`Mensaje: ${mensaje}`);
  return lines.join("\n");
}

export function channelHref(
  medio: string,
  text: string,
  contact: { whatsappNumber: string; email: string },
): string {
  if (medio === "WhatsApp") {
    return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }
  const subject = "Consulta para Estudio Ferreyra";
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}

function selfCheck(): void {
  const options: ConsultaOptions = {
    medios: ["WhatsApp", "Email"],
    necesidades: ["Monotributo"],
    situaciones: ["Tengo actividad", "Voy a empezar"],
    actividades: ["Pyme"],
    modalidades: ["Presencial en Córdoba", "Videollamada"],
  };
  const valid: ConsultaInput = {
    nombre: " Ana ",
    medio: "WhatsApp",
    necesidad: "Monotributo",
    situacion: "Voy a empezar",
    actividad: "Pyme",
    modalidad: "Videollamada",
    mensaje: "   ",
  };
  const text = formatConsulta(valid);
  const bad = validateConsulta(
    { nombre: "A", medio: "", necesidad: "", situacion: "", actividad: "", modalidad: "", mensaje: "" },
    options,
  );
  if (
    !text.includes("Nombre: Ana") ||
    text.includes("Mensaje:") ||
    text.toLowerCase().includes("precio") ||
    Object.keys(validateConsulta(valid, options)).length !== 0 ||
    !bad.nombre ||
    !bad.medio ||
    channelHref("WhatsApp", "Hola", { whatsappNumber: "5490000000000", email: "a@b.com" }) !==
      "https://wa.me/5490000000000?text=Hola" ||
    !channelHref("Email", "Hola", { whatsappNumber: "1", email: "a@b.com" }).startsWith("mailto:a@b.com?subject=")
  ) {
    throw new Error("consulta");
  }
}

selfCheck();
