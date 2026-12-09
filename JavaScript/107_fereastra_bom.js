// 107 - Fereastra browserului (BOM): BOM (Browser Object Model): obiectul window reprezinta fereastra browserului. Variabilele globale si document sunt proprietati ale lui window; innerWidth/innerHeight dau dimensiunea.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// dimensiuni = numele functiei/metodei definite aici; in paranteze sunt parametrii
function dimensiuni() {
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // return = intoarce rezultatul functiei si o opreste
  // window = obiectul fereastra browserului (obiectul global)
  // .innerWidth = latimea interioara a ferestrei
  // .innerHeight = inaltimea interioara a ferestrei
  return `${window.innerWidth} × ${window.innerHeight}`;
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// dimensiuni(...) = apeleaza functia dimensiuni, definita in acest exemplu
afiseazaRezultat("dimensiuni fereastră:", dimensiuni());
// var = declara o variabila (stil vechi, vizibila in toata functia)
var globala = "sunt pe window";
// .globala = proprietate/metoda definita in acest exemplu
afiseazaRezultat("window.globala:", window.globala);
// .document = documentul (pagina) din fereastra respectiva
// document = obiectul care reprezinta pagina HTML (DOM)
// === = egalitate stricta (aceeasi valoare si acelasi tip)
afiseazaRezultat("window.document === document:", window.document === document);
// let = declara o variabila vizibila doar in blocul { } curent
let fereastra;
// deschide = numele functiei/metodei definite aici; in paranteze sunt parametrii
function deschide() {
  // .open(...) = deschide (fereastra noua / cerere HTTP)
  fereastra = window.open("", "", "width=300,height=200");
  // if = executa blocul doar daca conditia este adevarata
  if (fereastra) {
    // .write(text) = scrie direct in document
    fereastra.document.write("<p>Fereastră nouă</p>");
  }
}
// inchide = numele functiei/metodei definite aici; in paranteze sunt parametrii
function inchide() {
  if (fereastra) {
    // .close() = inchide fereastra
    fereastra.close();
  }
}
