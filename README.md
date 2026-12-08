# Vánoční dovolená – stránka

Soubory:
- `index.html` – stránka (neměnit)
- `data.js` – **veškerý obsah**: termín, ubytování, posádky, výlety, výchozí checklisty, hash hesla
- `firebase-config.js` – sdílení checklistů (volitelné)

Výchozí heslo: `vanoce2026`

## 1. Zveřejnění na GitHub Pages
1. Na github.com → **New repository** → název např. `vanoce` → **Public** (Pages z privátního repa jde jen s placeným GitHubem).
2. **Add file → Upload files** → přetáhni `index.html`, `data.js`, `firebase-config.js` → **Commit changes**.
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → **Save**.
4. Za 1–2 minuty bude stránka na `https://TVOJE-JMENO.github.io/vanoce/`.

> Pozor: bez Firebase je heslo jen zámek na dveřích – kdo umí otevřít zdrojový kód, data.js si přečte. Adresu a kód ke klíčům proto nedávej do data.js, dokud nemáš Firebase, nebo je pošli posádkám zvlášť.

## 2. Sdílené checklisty (Firebase, zdarma, ~5 min)
1. https://console.firebase.google.com → **Add project** → název `vanoce` → Analytics vypnout.
2. **Build → Authentication → Get started → Email/Password → Enable.**
   Záložka **Users → Add user**: e-mail třeba `vanoce@nase-rodina.cz` (nemusí existovat), heslo = **společné heslo pro rodinu**.
3. **Build → Realtime Database → Create database** → lokace *europe-west1* → *Start in locked mode*.
   Záložka **Rules** → vlož a **Publish**:
   ```json
   { "rules": { ".read": "auth != null", ".write": "auth != null" } }
   ```
4. **Project settings (ozubené kolo) → Your apps → </> (Web)** → zaregistruj → zkopíruj objekt `firebaseConfig`.
5. Do `firebase-config.js` vlož:
   ```js
   window.FIREBASE = {
     sharedEmail: "vanoce@nase-rodina.cz",
     config: { /* sem obsah firebaseConfig */ },
   };
   ```
6. **Authentication → Settings → Authorized domains → Add domain** → `TVOJE-JMENO.github.io`.
7. Nahraj nový `firebase-config.js` na GitHub. Hotovo – všichni vidí stejné odškrtávání živě.

## Úpravy obsahu
Uprav `data.js` přímo na GitHubu (ikona tužky) → Commit. Stránka se obnoví do minuty.
