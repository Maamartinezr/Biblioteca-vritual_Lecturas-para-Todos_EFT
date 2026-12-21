import { availabilityLabel } from '../../utils/library';
export default function AvailabilityBadge({ book }) {
  return (
    <span
      className={`badge ${book.copiasDisponibles > 0 ? 'badge-available' : 'badge-unavailable'}`}
    >
      <span aria-hidden="true" className="status-dot" />
      {availabilityLabel(book)}
    </span>
  );
}
