/* TD Everest CRM — службовий файл, щоб браузер дозволив «встановити як додаток». Нічого не кешує: CRM завжди свіжа. */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
