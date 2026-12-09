// 075 - Constructori de obiecte: O functie constructor (nume cu majuscula) creeaza multe obiecte de acelasi tip cu new. Constructori predefiniti: Object, Array, Date, RegExp, Map, Set...

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// Persoana = numele functiei/metodei definite aici; in paranteze sunt parametrii
function Persoana(prenume, nume, varsta) {
  // this = obiectul curent (cel care apeleaza codul)
  // .prenume = proprietate/metoda definita in acest exemplu
  this.prenume = prenume;
  // .nume = proprietate/metoda definita in acest exemplu
  this.nume = nume;
  // .varsta = proprietate/metoda definita in acest exemplu
  this.varsta = varsta;
  // .numeComplet = proprietate/metoda definita in acest exemplu
  this.numeComplet = function () {
    // return = intoarce rezultatul functiei si o opreste
    return this.prenume + " " + this.nume;
  };
}
// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Persoana(...) = apeleaza functia Persoana, definita in acest exemplu
const tata = new Persoana("Ion", "Pop", 50);
const mama = new Persoana("Ana", "Pop", 48);
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat(tata.numeComplet(), "și", mama.numeComplet());
// .ochi = proprietate/metoda definita in acest exemplu
mama.ochi = "verzi"; // doar pe acest obiect
afiseazaRezultat("tata.ochi:", tata.ochi, "| mama.ochi:", mama.ochi);
// instanceof = verifica daca obiectul este creat din clasa data
afiseazaRezultat("instanceof:", tata instanceof Persoana);
