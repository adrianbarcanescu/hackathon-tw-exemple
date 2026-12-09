// 084 - Metoda apply(): apply() este ca call(), dar argumentele se dau ca tablou: f.apply(obiect, [a, b]). Exemplu clasic: Math.max.apply(null, tablou) (azi: Math.max(...tablou)).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const persoana = {
  numeComplet(oras) {
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // return = intoarce rezultatul functiei si o opreste
    // this = obiectul curent (cel care apeleaza codul)
    // .prenume = proprietate/metoda definita in acest exemplu
    // .nume = proprietate/metoda definita in acest exemplu
    return `${this.prenume} ${this.nume} din ${oras}`;
  }
};
const p = { prenume: "Ion", nume: "Pop" };
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .numeComplet = proprietate a obiectului
// .apply(obiect, [arg]) = ca call, dar argumentele vin intr-un tablou
afiseazaRezultat(persoana.numeComplet.apply(p, ["Iași"]));
// Math = obiect cu constante si functii matematice
// .max(...) = cea mai mare valoare
// null = valoare goala, setata intentionat
afiseazaRezultat("Math.max.apply:", Math.max.apply(null, [1, 9, 3]));
// ... = operatorul spread/rest: desface un tablou/obiect in elemente sau aduna argumentele intr-un
// tablou
afiseazaRezultat("echivalent modern:", Math.max(...[1, 9, 3]));
