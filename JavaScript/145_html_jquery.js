// 145 - Elemente HTML - jQuery si JavaScript: Lucrul cu continutul elementelor. jQuery: .text(), .html(), .hide(), .show(), .parent(). JavaScript: textContent, innerHTML, style.display, parentNode.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const el = document.getElementById("demo");
// function = defineste o functie (bloc de cod reutilizabil)
// setText = numele functiei/metodei definite aici; in paranteze sunt parametrii
function setText() {
  // .textContent = textul din interiorul elementului
  el.textContent = "Text <b>nou</b>";
} // $("#demo").text("...")
// setHtml = numele functiei/metodei definite aici; in paranteze sunt parametrii
function setHtml() {
  // .innerHTML = continutul HTML din interiorul elementului
  el.innerHTML = "HTML <b>nou</b>";
} // $("#demo").html("...")
// ascunde = numele functiei/metodei definite aici; in paranteze sunt parametrii
function ascunde() {
  // .style = stilurile CSS inline ale elementului
  // .display = proprietatea CSS display
  el.style.display = "none";
} // $("#demo").hide()
// arata = numele functiei/metodei definite aici; in paranteze sunt parametrii
function arata() {
  el.style.display = "";
} // $("#demo").show()
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .parentNode = nodul parinte
// .id = identificatorul elementului
afiseazaRezultat("Părintele elementului:", el.parentNode.id); // $("#demo").parent()
