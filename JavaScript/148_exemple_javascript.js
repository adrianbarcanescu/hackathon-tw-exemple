// 148 - Exemple JavaScript: Recapitulare cu exemple scurte din fiecare capitol de baza: output, variabile, operatori, conditii, bucle, functii, obiecte, tablouri, siruri, numere, Math, Date, RegExp, erori.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("Output:", "Salut!");
// let = declara o variabila vizibila doar in blocul { } curent
let x = 5,
  y = 6;
// ** = ridicare la putere
afiseazaRezultat("Variabile / operatori:", x + y, x * y, x ** 2);
// conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
afiseazaRezultat("Condiție:", x > y ? "x mai mare" : "y mai mare");
let s = "";
// for = bucla care repeta un bloc de cod
// ++ / -- = creste / scade valoarea cu 1
// += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
for (let i = 1; i <= 5; i++) s += i;
afiseazaRezultat("Buclă for:", s);
// const = declara o constanta (nu poate fi reatribuita)
// => = functie sageata (arrow function): (parametri) => corpul functiei
const patrat = n => n * n;
// patrat(...) = apeleaza functia patrat, definita in acest exemplu
afiseazaRezultat("Funcție:", patrat(7));
const pers = { nume: "Ana", varsta: 25 };
// .nume = proprietate/metoda definita in acest exemplu
afiseazaRezultat("Obiect:", pers.nume);
const fructe = ["Măr", "Pară", "Prună"];
// .sort() = sorteaza tabloul (ca text, daca nu primeste functie de comparare)
// .join(separator) = uneste elementele tabloului intr-un text
afiseazaRezultat("Tablou:", fructe.sort().join(", "));
// .toUpperCase() = transforma textul in litere mari
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("Șir:", "javascript".toUpperCase(), "| lungime:", "javascript".length);
afiseazaRezultat(
  "Număr:",
  // .toFixed(n) = numarul ca text, cu n zecimale
  (3.14159).toFixed(2),
  "| Math.random între 1-10:",
  // Math = obiect cu constante si functii matematice
  // .floor(x) = rotunjeste in jos
  // .random() = numar aleator intre 0 (inclusiv) si 1 (exclusiv)
  Math.floor(Math.random() * 10) + 1
);
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
// .toDateString() = data intr-un format citibil
afiseazaRezultat("Data:", new Date().toDateString());
// /.../ = expresie regulata (sablon de cautare in text); g = toate potrivirile, i = fara diferenta
// intre litere mari si mici
// .test(text) = true daca expresia regulata se potriveste
afiseazaRezultat("RegExp:", /web/i.test("Tehnologii WEB"));
// try = bloc de cod testat pentru erori
try {
  // null = valoare goala, setata intentionat
  // .x = coordonata x
  null.x;
// catch = bloc care trateaza eroarea aparuta in try
} catch (e) {
  // .name = numele
  afiseazaRezultat("Eroare prinsă:", e.name);
}
