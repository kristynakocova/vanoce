// =============================================================
//  FIREBASE – sdílené checklisty pro všechny.
//  Když necháš FIREBASE = null, checklisty se ukládají jen
//  v prohlížeči (každý uvidí jen svoje odškrtnutí).
//  Postup nastavení je v README.md.
// =============================================================

window.FIREBASE = null;

/* Po nastavení to bude vypadat takhle:
window.FIREBASE = {
  sharedEmail: "vanoce@nase-rodina.cz",   // účet ve Firebase Authentication, jeho heslo = společné heslo
  config: {
    apiKey: "...",
    authDomain: "...firebaseapp.com",
    databaseURL: "https://...firebasedatabase.app",
    projectId: "...",
    appId: "...",
  },
};
*/
