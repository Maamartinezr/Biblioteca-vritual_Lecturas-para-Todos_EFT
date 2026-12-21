import { http, HttpResponse, delay } from 'msw';
import { validateInterest } from '../../utils/bookclub.js';

// Solo un contador volátil: no se conservan datos personales ni inscripciones.
let nextRequest = 0;
export const bookclubHandlers = [
  http.post('/api/bookclub/inscripciones', async ({ request }) => {
    let payload;
    try {
      payload = await request.json();
    } catch {
      return HttpResponse.json(
        { message: 'La solicitud debe contener JSON válido.' },
        { status: 400 },
      );
    }
    const required = ['nombre', 'correo', 'bookclubId', 'experiencia', 'fechaSolicitud'];
    if (!payload || required.some((field) => typeof payload[field] !== 'string')) {
      return HttpResponse.json(
        { message: 'Completa los campos obligatorios de la solicitud.' },
        { status: 400 },
      );
    }
    const errors = validateInterest(payload);
    if (Object.keys(errors).length || Number.isNaN(Date.parse(payload.fechaSolicitud))) {
      return HttpResponse.json(
        { message: 'Revisa los datos de la solicitud.', errors },
        { status: 400 },
      );
    }
    await delay(400);
    nextRequest += 1;
    return HttpResponse.json(
      {
        id: `BC-${String(nextRequest).padStart(4, '0')}`,
        mensaje: 'Solicitud simulada recibida.',
        simulada: true,
      },
      { status: 201 },
    );
  }),
];
