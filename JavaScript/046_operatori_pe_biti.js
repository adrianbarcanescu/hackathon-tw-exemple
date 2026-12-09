// 046 - Operatori pe biti: Operatorii pe biti lucreaza pe intregi de 32 de biti: & (SI), | (SAU), ^ (SAU exclusiv), ~ (NU), << (deplasare stanga), >> (dreapta cu semn), >>> (dreapta fara semn).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// .toString() = transforma valoarea in text
// .padStart(lungime, caracter) = completeaza textul la inceput
// .slice(start, sfarsit) = copiaza o portiune (fara sa modifice originalul)
// => = functie sageata (arrow function): (parametri) => corpul functiei
const bin = n => (n >>> 0).toString(2).padStart(4, "0").slice(-8);
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// bin(...) = apeleaza functia bin, definita in acest exemplu
afiseazaRezultat("5 =", bin(5), "| 1 =", bin(1));
afiseazaRezultat("5 & 1 =", 5 & 1, bin(5 & 1));
afiseazaRezultat("5 | 1 =", 5 | 1, bin(5 | 1));
afiseazaRezultat("5 ^ 1 =", 5 ^ 1, bin(5 ^ 1));
afiseazaRezultat("~5 =", ~5);
afiseazaRezultat("5 << 1 =", 5 << 1, "| 5 >> 1 =", 5 >> 1, "| -5 >>> 28 =", -5 >>> 28);
// Aplicatie: verificare numar par
// === = egalitate stricta (aceeasi valoare si acelasi tip)
afiseazaRezultat("7 este par?", (7 & 1) === 0);
