export const site = {
  name: "Vishnu Mangoes",
  position: "Ratnagiri & Devgadh Alphonso mango specialist",
  whatsappNumber: "919892142473",
  whatsappDisplay: "+91 98921 42473",
} as const;

export function whatsappLink(message?: string) {
  return `https://wa.me/${site.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
