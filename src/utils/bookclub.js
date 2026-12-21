import { bookclubs, readerExperiences } from '../data/bookclubs.js';

export function validateInterest(values) {
  const errors = {};
  if (!values.nombre.trim()) errors.nombre = 'Escribe tu nombre completo.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.correo.trim()))
    errors.correo = 'Escribe un correo electrónico válido.';
  if (!bookclubs.some((club) => club.id === values.bookclubId))
    errors.bookclubId = 'Selecciona un BookClub.';
  if (!readerExperiences.some((item) => item.id === values.experiencia))
    errors.experiencia = 'Selecciona tu experiencia como lector.';
  return errors;
}

export function createInterestPayload(values, now = new Date()) {
  return {
    ...values,
    nombre: values.nombre.trim(),
    correo: values.correo.trim(),
    motivacion: values.motivacion.trim(),
    fechaSolicitud: now.toISOString(),
  };
}
