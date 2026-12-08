export const SERVICE_GROUPS = [
  {
    id: "empezar",
    title: "Para empezar",
    blurb: "El primer paso: darte de alta y dejar las cosas en orden.",
    icon: "seed",
    items: ["Monotributo", "Inscripciones y altas", "Asesoramiento para abrir una empresa"],
  },
  {
    id: "dia",
    title: "Día a día",
    blurb: "Sueldos e impuestos, mes a mes.",
    icon: "calendar",
    items: ["Liquidación de sueldos", "Impuestos"],
  },
  {
    id: "cierres",
    title: "Cierres y presentaciones",
    blurb: "Cuando hay que cerrar números y presentar.",
    icon: "file",
    items: ["Balances", "Declaraciones juradas", "Asesoramiento impositivo"],
  },
] as const;

export const NECESIDADES = [
  ...SERVICE_GROUPS.flatMap((group) => group.items),
  "No sé, necesito orientación",
] as const;
