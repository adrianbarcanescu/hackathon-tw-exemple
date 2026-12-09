// 072 - Metodele obiectelor: Metodele sunt functii pastrate ca proprietati; se apeleaza cu obiect.metoda(). Se pot adauga metode noi oricand; this indica obiectul.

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
  numeComplet() {
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // return = intoarce rezultatul functiei si o opreste
    // this = obiectul curent (cel care apeleaza codul)
    // .prenume = proprietate/metoda definita in acest exemplu
    // .nume = proprietate/metoda definita in acest exemplu
    return `${this.prenume} ${this.nume}`;
  }
};
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .numeComplet = proprietate a obiectului
afiseazaRezultat(persoana.numeComplet());
// typeof = intoarce tipul unei valori, ca text
afiseazaRezultat("fără (): ", typeof persoana.numeComplet);
// .majuscule = proprietate/metoda definita in acest exemplu
// function = defineste o functie (bloc de cod reutilizabil)
persoana.majuscule = function () {
  // .toUpperCase() = transforma textul in litere mari
  return this.numeComplet().toUpperCase();
}; // metoda noua
afiseazaRezultat(persoana.majuscule());
