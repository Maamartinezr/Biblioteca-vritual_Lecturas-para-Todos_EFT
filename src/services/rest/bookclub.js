import { request } from '../http';
export const sendInterest = (payload) =>
  request(
    '/api/bookclub/inscripciones',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    },
    'No pudimos enviar tu solicitud simulada. Tus datos siguen en el formulario; vuelve a intentarlo.',
  );
