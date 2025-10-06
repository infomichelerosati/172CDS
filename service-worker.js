// Definisce un nome univoco per la cache.
// Cambiare questo nome ogni volta che si aggiornano i file forzerà l'aggiornamento della cache.
const CACHE_NAME = 'art172-cds-pwa-v1';

// Elenco dei file fondamentali per il funzionamento offline dell'app.
const urlsToCache = [
  '/',
  './index.html',
  './manifest.json',
  './icon-192x192.png',
  './icon-512x512.png'
];

// Evento 'install': si attiva quando il service worker viene installato per la prima volta.
self.addEventListener('install', event => {
  // Aspetta che il processo di caching sia completato prima di considerare l'installazione finita.
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache aperta');
        // Aggiunge tutti i file dell'elenco alla cache.
        return cache.addAll(urlsToCache);
      })
  );
});

// Evento 'fetch': si attiva per ogni richiesta di rete fatta dalla pagina.
// Questo permette di intercettare le richieste e rispondere con i dati dalla cache se disponibili.
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Se la risorsa è già nella cache, la restituisce.
        if (response) {
          return response;
        }
        // Altrimenti, esegue la richiesta di rete.
        return fetch(event.request);
      }
    )
  );
});

