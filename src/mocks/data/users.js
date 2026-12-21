const names = [
  'Camila Rojas',
  'Diego Muñoz',
  'Valentina Soto',
  'Joaquín Pérez',
  'Francisca Díaz',
  'Matías González',
  'Catalina Silva',
  'Benjamín Torres',
  'Antonia Herrera',
  'Vicente Castro',
  'Josefa Morales',
  'Tomás Fuentes',
];
export const users = names.map((nombre, index) => ({
  id: `usuario-${index + 1}`,
  nombre,
  correo: `lector${index + 1}@example.com`,
}));
