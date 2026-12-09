// Datos de contacto. Un campo vacío (o con un placeholder sin completar) no se renderiza.

export interface ContactData {
  email: string;
  linkedin: string;
  github: string;
  phone: string;
  phoneWaLink: string;
  /**
   * El teléfono NO se publica: un número en una web pública atrae spam y bots.
   * Para mostrarlo: completá phone y phoneWaLink y poné showPhone en true.
   * Mientras showPhone sea false, dejalos vacíos: todo lo que está en este archivo viaja
   * dentro del código del sitio y cualquiera lo puede leer, aunque no se muestre.
   */
  showPhone: boolean;
  /** Se calcula en build: true solo si existe public/cv.pdf. */
  hasCv: boolean;
}

export const contact: ContactData = {
  email: 'p.velaz82@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pedro-ezequiel-velaz-5a3a50221',
  github: 'https://github.com/VelazPedro',
  phone: '',
  phoneWaLink: '',
  showPhone: false,
  hasCv: typeof __HAS_CV__ !== 'undefined' ? __HAS_CV__ : false,
};

/** true si el valor tiene contenido real (no vacío y sin placeholders tipo {{...}}). */
export function isFilled(value: string | undefined | null): value is string {
  if (typeof value !== 'string') return false;
  const v = value.trim();
  if (v === '') return false;
  if (v.includes('{{') || v.includes('}}')) return false;
  return true;
}

/** Nombre con el que se descarga el CV. */
export const CV_FILENAME = 'CV-Pedro-Ezequiel-Velaz.pdf';

export function cvUrl(): string | null {
  if (!contact.hasCv) return null;
  // en la versión de un solo archivo (PedroDesk.html) el CV viaja embebido
  const embedded = typeof __CV_DATA__ !== 'undefined' ? __CV_DATA__ : '';
  return embedded || `${import.meta.env.BASE_URL}cv.pdf`;
}

export function phoneLink(c: ContactData = contact): string | null {
  return c.showPhone && isFilled(c.phone) && isFilled(c.phoneWaLink) ? c.phoneWaLink : null;
}
