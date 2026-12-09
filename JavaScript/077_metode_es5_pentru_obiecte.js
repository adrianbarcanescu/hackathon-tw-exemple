// 077 - Metode ES5 pentru obiecte: Metode ES5: Object.defineProperty (proprietati read-only/neenumerabile), Object.keys, Object.getOwnPropertyNames, Object.freeze, Object.seal, Object.preventExtensions.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
(function () {
  "use strict"; // in modul strict, scrierea in obiecte blocate arunca erori
  // const = declara o constanta (nu poate fi reatribuita)
  const persoana = { prenume: "Ion", nume: "Pop" };
  // Object = constructorul de baza al obiectelor; are metode utile (keys, values etc.)
  // .defineProperty(obiect, nume, descriere) = adauga/modifica o proprietate
  Object.defineProperty(persoana, "cnp", {
    value: "1900101000000",
    // false = valoarea booleana fals
    writable: false,
    enumerable: false
  });
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // .keys() = cheile (numele proprietatilor)
  afiseazaRezultat("keys (fără cnp):", Object.keys(persoana));
  // .getOwnPropertyNames(obiect) = numele tuturor proprietatilor proprii
  afiseazaRezultat("getOwnPropertyNames:", Object.getOwnPropertyNames(persoana));

  // .freeze(obiect) = obiectul nu mai poate fi modificat
  const inghetat = Object.freeze({ a: 1 });
  // try = bloc de cod testat pentru erori
  try {
    // .a = proprietate/metoda definita in acest exemplu
    inghetat.a = 2;
  // catch = bloc care trateaza eroarea aparuta in try
  } catch (e) {
    // .name = numele
    afiseazaRezultat("freeze:", e.name);
  }
  // .isFrozen(obiect) = true daca obiectul este inghetat
  afiseazaRezultat("isFrozen:", Object.isFrozen(inghetat));

  // .seal(obiect) = nu se mai pot adauga sau sterge proprietati
  const sigilat = Object.seal({ b: 1 });
  // .b = proprietate/metoda definita in acest exemplu
  sigilat.b = 5; // modificare permisa
  try {
    // .c = proprietate/metoda definita in acest exemplu
    sigilat.c = 1;
  } catch (e) {
    afiseazaRezultat("seal (adăugare interzisă):", e.name);
  }
  afiseazaRezultat("sigilat.b =", sigilat.b);
})();
