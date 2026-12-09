// 074 - Accesori get si set: Getterii (get) si setterii (set) arata ca proprietati, dar ruleaza cod: pot calcula valori sau valida datele. Object.defineProperty ii poate adauga ulterior.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const persoana = {
  prenume: "Ion",
  nume: "Pop",
  _limba: "ro",
  // get = defineste o metoda citita ca o proprietate (getter)
  get numeComplet() {
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // return = intoarce rezultatul functiei si o opreste
    // this = obiectul curent (cel care apeleaza codul)
    // .prenume = proprietate/metoda definita in acest exemplu
    // .nume = proprietate/metoda definita in acest exemplu
    return `${this.prenume} ${this.nume}`;
  },
  // set = defineste o metoda apelata la atribuirea unei proprietati (setter)
  // limba = numele functiei/metodei definite aici; in paranteze sunt parametrii
  set limba(l) {
    // ._limba = proprietate/metoda definita in acest exemplu
    // .toLowerCase() = transforma textul in litere mici
    this._limba = l.toLowerCase();
  }, // normalizeaza valoarea
  get limba() {
    return this._limba;
  }
};
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .numeComplet = proprietate a obiectului
afiseazaRezultat("getter:", persoana.numeComplet); // fara paranteze
// .limba = proprietate/metoda definita in acest exemplu
persoana.limba = "EN";
afiseazaRezultat("setter:", persoana.limba);

const contor = { valoare: 0 };
// Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
// .defineProperty(obiect, nume, descriere) = adauga/modifica o proprietate
Object.defineProperty(contor, "incrementeaza", {
  get() {
    // .valoare = proprietate/metoda definita in acest exemplu
    // ++ / -- = creste / scade valoarea cu 1
    return ++this.valoare;
  }
});
// .incrementeaza = proprietate a obiectului
contor.incrementeaza;
contor.incrementeaza;
afiseazaRezultat("defineProperty:", contor.valoare);
