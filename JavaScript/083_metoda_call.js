// 083 - Metoda call(): call() apeleaza o metoda cu alt obiect ca this si cu argumente separate: f.call(obiect, arg1, arg2).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const persoana = {
  numeComplet(oras, tara) {
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // return = intoarce rezultatul functiei si o opreste
    // this = obiectul curent (cel care apeleaza codul)
    // .prenume = proprietate/metoda definita in acest exemplu
    // .nume = proprietate/metoda definita in acest exemplu
    return `${this.prenume} ${this.nume}, ${oras}, ${tara}`;
  }
};
const p1 = { prenume: "Ion", nume: "Pop" };
const p2 = { prenume: "Ana", nume: "Rus" };
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .numeComplet = proprietate a obiectului
// .call(obiect, ...arg) = apeleaza functia cu this = obiect
afiseazaRezultat(persoana.numeComplet.call(p1, "Iași", "România"));
afiseazaRezultat(persoana.numeComplet.call(p2, "Chișinău", "Moldova"));
