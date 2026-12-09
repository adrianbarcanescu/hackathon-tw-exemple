// 102 - Ascultatori de evenimente: addEventListener(tip, functie, optiuni) ataseaza mai multi ascultatori aceluiasi element, fara sa-i suprascrie. removeEventListener ii elimina. useCapture alege captura sau propagare (bubbling).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const btn = document.getElementById("btn");
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// => = functie sageata (arrow function): (parametri) => corpul functiei
const unu = () => afiseazaRezultat("ascultător 1");
const doi = () => afiseazaRezultat("ascultător 2");
// .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
btn.addEventListener("click", unu);
btn.addEventListener("click", doi); // ambele ruleaza
document.getElementById("scoate").addEventListener("click", () => {
  // .removeEventListener(tip, functie) = elimina ascultatorul
  btn.removeEventListener("click", doi);
  afiseazaRezultat("ascultătorul 2 a fost eliminat");
});
// window = obiectul fereastra browserului (obiectul global)
// .textContent = textul din interiorul elementului
// innerWidth = latimea interioara a ferestrei, in pixeli
window.addEventListener("resize", () => (document.getElementById("w").textContent = innerWidth));

// Propagare: evenimentul urca de la copil la parinte
document
  .getElementById("parinte")
  .addEventListener("click", () => afiseazaRezultat("părinte (bubbling)"));
document.getElementById("copil").addEventListener("click", () => afiseazaRezultat("copil"));
