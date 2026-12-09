// 052 - Cuvantul cheie this: this se refera la un obiect, in functie de context: in metoda -> obiectul; singur -> window; in functie stricta -> undefined; in eveniment -> elementul; cu call/apply/bind -> obiectul dat.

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
    // return = intoarce rezultatul functiei si o opreste
    // this = obiectul curent (cel care apeleaza codul)
    // .prenume = proprietate/metoda definita in acest exemplu
    // .nume = proprietate/metoda definita in acest exemplu
    return this.prenume + " " + this.nume;
  }
};
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .numeComplet = proprietate a obiectului
afiseazaRezultat("în metodă:", persoana.numeComplet());
// window = obiectul fereastra browserului (obiectul global)
// === = egalitate stricta (aceeasi valoare si acelasi tip)
afiseazaRezultat("singur (la nivel global):", this === window);
const alta = { prenume: "Ana", nume: "Ionescu" };
// .call(obiect, ...arg) = apeleaza functia cu this = obiect
afiseazaRezultat("call cu alt obiect:", persoana.numeComplet.call(alta));
// .bind(obiect) = functie noua cu this legat de obiect
const legat = persoana.numeComplet.bind(alta);
// legat(...) = apeleaza functia legat, definita in acest exemplu
afiseazaRezultat("bind:", legat());
