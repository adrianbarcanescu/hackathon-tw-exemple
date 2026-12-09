// 054 - Clase JavaScript: O clasa este un sablon pentru obiecte: class Nume { constructor() {...} metode() {...} }. new Nume(...) creeaza un obiect si apeleaza constructorul.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// class = defineste o clasa (sablon pentru obiecte)
class Masina {
  // constructor = metoda rulata automat la crearea obiectului
  constructor(nume, an) {
    // this = obiectul curent (cel care apeleaza codul)
    // .nume = proprietate/metoda definita in acest exemplu
    this.nume = nume;
    // .an = proprietate/metoda definita in acest exemplu
    this.an = an;
  }
  varsta() {
    // return = intoarce rezultatul functiei si o opreste
    // new = creeaza un obiect nou cu ajutorul unui constructor
    // Date = obiect pentru lucrul cu date calendaristice si ore
    // .getFullYear() = anul (4 cifre)
    return new Date().getFullYear() - this.an;
  }
}
// const = declara o constanta (nu poate fi reatribuita)
// Masina(...) = apeleaza functia Masina, definita in acest exemplu
const m1 = new Masina("Ford", 2014);
const m2 = new Masina("Audi", 2019);
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .varsta = proprietate a obiectului
afiseazaRezultat(`${m1.nume} are ${m1.varsta()} ani`);
afiseazaRezultat(`${m2.nume} are ${m2.varsta()} ani`);
// typeof = intoarce tipul unei valori, ca text
afiseazaRezultat("typeof Masina:", typeof Masina);
