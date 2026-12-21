import '@testing-library/jest-dom';

// El navegador resuelve rutas relativas. El fetch nativo de Node necesita una URL absoluta.
const nativeFetch = globalThis.fetch;
globalThis.fetch = (input, init) =>
  nativeFetch(typeof input === 'string' ? new URL(input, window.location.origin) : input, init);
