(function () {
  var en = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase() === 'en';
  var D = {
    'Enviar comentario': 'Send comment',
    'Enviar petición': 'Send request',
    'Enviar reporte': 'Send report',
    'Enviar mensaje': 'Send message',
    'Falta configurar la clave de envío del formulario.': 'The form access key is not configured.',
    'Enviando…': 'Sending…',
    '¡Enviado! Gracias por escribir.': 'Sent! Thanks for writing.',
    'No se pudo enviar. Inténtalo de nuevo.': 'Could not send. Please try again.',
    'No se pudo enviar. Revisa tu conexión.': 'Could not send. Check your connection.',
    'Sin versión publicada': 'No version published',
    'Ver en GitHub': 'View on GitHub',
    'No disponible': 'Unavailable',
    'Tema: ': 'Theme: ',
    'automático': 'automatic',
    'claro': 'light',
    'oscuro': 'dark',
    'Tema cambiado': 'Theme changed',
    'Ajustar a la pantalla': 'Fit to screen',
    'Ampliar imagen': 'Enlarge image',
    'Ampliar: ': 'Enlarge: ',
    'imagen': 'image',
    '¿Cuántas apps abres para escuchar música?': 'How many apps do you open to listen to music?',
    'Cuatro caminos… y una buena alternativa.': 'Four paths… and one great alternative.',
    'Todas tus fuentes, en una sola aplicación.': 'All your sources, in one app.',
    'FrikiMusic llega a tu PC.': 'FrikiMusic comes to your PC.'
  };
  window.FM = {
    en: en,
    locale: en ? 'en-US' : 'es-ES',
    t: function (s) { return en && Object.prototype.hasOwnProperty.call(D, s) ? D[s] : s; }
  };
})();
