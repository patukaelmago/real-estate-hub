import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string) {
  if (currency === 'ARS') {
    return `$ ${price.toLocaleString('es-AR')}`;
  }
  return `U$D ${price.toLocaleString('en-US')}`;
}

export function formatArea(area?: number | null) {
  if (!area) return null;
  return `${area} m²`;
}
