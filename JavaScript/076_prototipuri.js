// 076 - Prototipuri de obiecte: Fiecare obiect mosteneste proprietati si metode din prototipul lui. Constructor.prototype permite adaugarea de metode comune tuturor obiectelor create cu acel constructor.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// Persoana = numele functiei/metodei definite aici; in paranteze sunt parametrii
function Persoana(prenume, nume) {
  // this = obiectul curent (cel care apeleaza codul)
  // .prenume = proprietate/metoda definita in acest exemplu
  this.prenume = prenume;
  // .nume = proprietate/metoda definita in acest exemplu
  this.nume = nume;
}
// .prototype = prototipul comun al obiectelor create de constructor
// .nationalitate = proprietate/metoda definita in acest exemplu
Persoana.prototype.nationalitate = "română"; // proprietate comuna
// .numeComplet = proprietate/metoda definita in acest exemplu
Persoana.prototype.numeComplet = function () {
  // return = intoarce rezultatul functiei si o opreste
  return this.prenume + " " + this.nume;
};

// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Persoana(...) = apeleaza functia Persoana, definita in acest exemplu
const p = new Persoana("Ion", "Pop");
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat(p.numeComplet(), "-", p.nationalitate);
// .hasOwnProperty(nume) = true daca obiectul are proprietatea proprie cu acel nume
afiseazaRezultat("proprietate proprie?", p.hasOwnProperty("nationalitate"));
afiseazaRezultat(
  "prototipul lui p este Persoana.prototype:",
  // Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
  // .getPrototypeOf(obiect) = prototipul obiectului
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  Object.getPrototypeOf(p) === Persoana.prototype
);
