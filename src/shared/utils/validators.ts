// src/shared/utils/validators.ts

/**
 * Validar número de teléfono según reglas de negocio
 * - Debe iniciar en "3"
 * - Longitud: 10 caracteres
 * - Solo valores numéricos
 */
export const validatePhoneNumber = (phone: string): string => {
  if (!phone) return 'El número de teléfono es requerido';
  if (!/^\d+$/.test(phone)) return 'Solo se permiten números';
  if (phone.length !== 10) return 'Debe tener exactamente 10 dígitos';
  if (!phone.startsWith('3')) return 'El número debe iniciar con 3';
  return '';
};

/**
 * Validar monto de recarga según reglas de negocio
 * - Valor mínimo: 1,000
 * - Valor máximo: 100,000
 */
export const validateAmount = (amount: string): string => {
  const numAmount = Number(amount);
  if (!amount) return 'El valor es requerido';
  if (isNaN(numAmount)) return 'Debe ser un número válido';
  if (numAmount < 1000) return 'El valor mínimo es $1,000';
  if (numAmount > 100000) return 'El valor máximo es $100,000';
  return '';
};

/**
 * Generar trace único para transacciones
 * Máximo 12 caracteres
 */
export const generateTrace = (): string => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${timestamp}${random}`;
};

/**
 * Formatear moneda en pesos colombianos
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(amount);
};

/**
 * Formatear fecha legible
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

/**
 * Formatear número de teléfono
 * Ejemplo: 3001234567 → 300 123 4567
 */
export const formatPhoneNumber = (phone: string): string => {
  if (phone.length === 10) {
    return `${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6)}`;
  }
  return phone;
};