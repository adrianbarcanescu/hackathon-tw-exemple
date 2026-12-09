// 016 - Obiecte JavaScript: Un obiect grupeaza proprietati (nume: valoare) si metode (functii). Acces: obiect.proprietate sau obiect["proprietate"]; this se refera la obiectul curent.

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
  varsta: 50,
  // function = defineste o functie (bloc de cod reutilizabil)
  numeComplet: function () {
    // metoda
    // return = intoarce rezultatul functiei si o opreste
    // this = obiectul curent (cel care apeleaza codul)
    // .prenume = proprietate/metoda definita in acest exemplu
    // .nume = proprietate/metoda definita in acest exemplu
    return this.prenume + " " + this.nume;
  }
};
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat(persoana.prenume, persoana["varsta"]);
// .numeComplet = proprietate/metoda definita in acest exemplu
afiseazaRezultat("Metodă:", persoana.numeComplet());
// .oras = proprietate/metoda definita in acest exemplu
persoana.oras = "Iași"; // adaugam o proprietate
afiseazaRezultat(persoana);
