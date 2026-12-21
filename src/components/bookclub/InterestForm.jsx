import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { bookclubs, readerExperiences } from '../../data/bookclubs';
import { createInterestPayload, validateInterest } from '../../utils/bookclub';
import { sendInterest } from '../../services/rest/bookclub';
import Icon from '../common/Icon';

export default function InterestForm({ initialClub }) {
  const [values, setValues] = useState({
    nombre: '',
    correo: '',
    bookclubId: initialClub,
    experiencia: '',
    motivacion: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [requestId, setRequestId] = useState('');
  const [serviceError, setServiceError] = useState('');
  const inFlight = useRef(false);
  const errorSummary = useRef(null);
  const change = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: undefined });
  };
  async function submit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    const nextErrors = validateInterest(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      // El resumen ya está montado: enfocarlo comunica dónde revisar el formulario.
      errorSummary.current?.focus();
      return;
    }
    inFlight.current = true;
    setStatus('sending');
    try {
      const response = await sendInterest(createInterestPayload(values));
      setRequestId(response.id);
      setStatus('success');
    } catch (error) {
      setServiceError(error.message);
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  }
  if (status === 'success')
    return (
      <section
        className="interest-success panel"
        aria-labelledby="confirmation-title"
        role="status"
      >
        <span className="success-mark">
          <Icon name="check" />
        </span>
        <span className="eyebrow">Una nueva historia para compartir</span>
        <h2 id="confirmation-title">¡Solicitud simulada recibida!</h2>
        <p>
          Registramos la recepción de tu solicitud de demostración para{' '}
          <strong>{bookclubs.find((club) => club.id === values.bookclubId).name}</strong>.
        </p>
        <p className="request-reference">
          Referencia de demostración: <strong>{requestId}</strong>
        </p>
        <p>
          No existe una inscripción real ni se ha enviado un correo. Tus datos no se guardan en una
          base de datos.
        </p>
        <Link to="/bookclub" className="button">
          Volver a los BookClubs <Icon name="arrow" />
        </Link>
      </section>
    );
  return (
    <form
      className="interest-form panel"
      onSubmit={submit}
      noValidate
      aria-label="Solicitud de interés BookClub"
      aria-busy={status === 'sending'}
    >
      <div className="form-heading">
        <span className="eyebrow">Tu comunidad empieza con una conversación</span>
        <h2>¡Tu próxima historia comienza aquí!</h2>
        <p>Completa tus datos y cuéntanos a qué comunidad te gustaría unirte.</p>
      </div>
      <p className="form-demo-notice">
        Demostración académica: el envío se procesa en un servicio mock. No genera una inscripción
        real ni envía correos.
      </p>
      <div ref={errorSummary} tabIndex={-1} className="form-error-summary" role="status">
        {Object.keys(errors).some((key) => errors[key]) &&
          'Revisa los campos indicados antes de enviar.'}
      </div>
      <fieldset disabled={status === 'sending'}>
        <legend className="sr-only">
          Datos de la solicitud. Los campos marcados con asterisco son obligatorios.
        </legend>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="nombre">Nombre completo *</label>
            <input
              id="nombre"
              name="nombre"
              autoComplete="name"
              required
              maxLength={100}
              value={values.nombre}
              onChange={change}
              aria-invalid={Boolean(errors.nombre)}
              aria-describedby={errors.nombre ? 'nombre-error' : undefined}
            />
            {errors.nombre && (
              <p id="nombre-error" className="field-error">
                {errors.nombre}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="correo">Correo electrónico *</label>
            <input
              id="correo"
              name="correo"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={values.correo}
              onChange={change}
              aria-invalid={Boolean(errors.correo)}
              aria-describedby={errors.correo ? 'correo-error' : undefined}
            />
            {errors.correo && (
              <p id="correo-error" className="field-error">
                {errors.correo}
              </p>
            )}
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="bookclubId">BookClub de interés *</label>
          <select
            id="bookclubId"
            name="bookclubId"
            required
            value={values.bookclubId}
            onChange={change}
            aria-invalid={Boolean(errors.bookclubId)}
            aria-describedby={errors.bookclubId ? 'club-error' : undefined}
          >
            <option value="">Selecciona una comunidad</option>
            {bookclubs.map((club) => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
          </select>
          {errors.bookclubId && (
            <p id="club-error" className="field-error">
              {errors.bookclubId}
            </p>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="experiencia">Experiencia como lector *</label>
          <select
            id="experiencia"
            name="experiencia"
            required
            value={values.experiencia}
            onChange={change}
            aria-invalid={Boolean(errors.experiencia)}
            aria-describedby={errors.experiencia ? 'experiencia-error' : undefined}
          >
            <option value="">Cuéntanos cómo lees</option>
            {readerExperiences.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
          {errors.experiencia && (
            <p id="experiencia-error" className="field-error">
              {errors.experiencia}
            </p>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="motivacion">
            ¿Por qué te gustaría participar? <span>(Opcional)</span>
          </label>
          <textarea
            id="motivacion"
            name="motivacion"
            rows={4}
            maxLength={1000}
            value={values.motivacion}
            onChange={change}
            placeholder="Una lectura que te marcó, algo que te gustaría descubrir…"
          />
        </div>
        {status === 'error' && (
          <p role="alert" className="form-service-error">
            {serviceError}
          </p>
        )}
        <button className="button" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando solicitud…' : 'Enviar solicitud simulada'}
          <Icon name="arrow" />
        </button>
        {status === 'sending' && (
          <p role="status" className="form-progress">
            Estamos procesando tu solicitud de demostración…
          </p>
        )}
      </fieldset>
      <p className="form-footnote">
        Los campos con * son obligatorios. Para revisar la demostración, puedes utilizar datos
        ficticios.
      </p>
    </form>
  );
}
