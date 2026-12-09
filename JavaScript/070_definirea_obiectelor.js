// 070 - Definirea obiectelor: Moduri de a crea obiecte: literal { }, new Object(), constructor, Object.create(). Obiectele sunt mutabile si se transmit prin referinta.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const p1 = { prenume: "Ion", varsta: 50 }; // literal (recomandat)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
const p2 = new Object();
// .prenume = proprietate/metoda definita in acest exemplu
p2.prenume = "Ana"; // new Object()
// .create(prototip) = obiect nou cu prototipul dat
const p3 = Object.create(p1);
p3.prenume = "Dan"; // prototip p1
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .varsta = proprietate/metoda definita in acest exemplu
afiseazaRezultat(p1, p2, p3.prenume, p3.varsta);

const x = p1; // x si p1 sunt acelasi obiect
x.varsta = 10;
afiseazaRezultat("p1.varsta după x.varsta = 10:", p1.varsta);
