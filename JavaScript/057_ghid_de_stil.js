// 057 - Ghid de stil JavaScript: Conventii: camelCase pentru variabile si functii, CONSTANTE cu majuscule, spatii in jurul operatorilor, indentare de 2 spatii, ; la final, ghilimele consecvente, linii scurte, fara variabile globale inutile.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const PRET_TVA = 0.19; // constanta: MAJUSCULE

// function = defineste o functie (bloc de cod reutilizabil)
// calculeazaTotal = numele functiei/metodei definite aici; in paranteze sunt parametrii
function calculeazaTotal(pret, cantitate) {
  // functie: camelCase
  const subtotal = pret * cantitate; // spatii in jurul operatorilor
  // return = intoarce rezultatul functiei si o opreste
  return subtotal * (1 + PRET_TVA);
}

const produse = [
  { nume: "Carte", pret: 40 },
  { nume: "Pix", pret: 5 }
];

// for = bucla care repeta un bloc de cod
// of = parcurge valorile unui obiect iterabil in for...of
for (const produs of produse) {
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // .nume = proprietate/metoda definita in acest exemplu
  // calculeazaTotal(...) = apeleaza functia calculeazaTotal, definita in acest exemplu
  // .pret = proprietate/metoda definita in acest exemplu
  // .toFixed(n) = numarul ca text, cu n zecimale
  afiseazaRezultat(`${produs.nume}: ${calculeazaTotal(produs.pret, 2).toFixed(2)} lei`);
}
