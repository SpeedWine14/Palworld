# Palworld Offline — Windows (magyar)

Ez egy kezdeti scaffold a Palworld offline, magyar nyelvű referenciaalkalmazáshoz (Electron + React + Vite). Tartalmaz egy egyszerű UI-t:
- Pal lista és adatlap
- Item lista
- Kezdeti tenyésztés-kalkulátor váz

Fejlesztési parancsok

Telepítés:

1. Clone a repót és válts az ágra:

   git checkout feature/palworld-windows-app

2. Telepítsd a függőségeket:

   npm install

Fejlesztés futtatása:

   npm run dev

Build (.exe készítése):

   npm run build

Az elkészült futtatható fájlokat az electron-builder fogja előállítani (portable .exe alapértelmezettként).

Megjegyzések

- A képek webes URL-ekre mutatnak (picsum.photos) — egyszeri letöltés után az Electron cache tárolhatja őket. Ha szeretnéd a játékból vett képeket, töltsd fel a repo-ba vagy add meg az URL-eket.
- A jelenlegi adatbázis JSON fájlokban van a src/data mappában. Később könnyen migrálható SQLite-ra.

Folytatom a következő lépést: finom UI, több adatfeltöltés (összes pal és item magyar leírással), local caching képekhez és advanced breeding logika. Készíthetek egy release-t is, ha szeretnéd.
