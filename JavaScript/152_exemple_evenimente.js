// 152 - Exemple cu evenimente: Exemple de evenimente: mouse (click, dblclick, mousemove), tastatura (keydown), formular (input, submit), fereastra (resize), plus obiectul event cu coordonate si tasta apasata.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const zona = document.getElementById("zona");
// `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
// .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
// .textContent = textul din interiorul elementului
// .offsetX = pozitia x a mouse-ului in element
// ATENTIE (D-03): .offsetX nu apare in documentatia incarcata; se cere documentatia aferenta
// .offsetY = pozitia y a mouse-ului in element
// ATENTIE (D-03): .offsetY nu apare in documentatia incarcata; se cere documentatia aferenta
// => = functie sageata (arrow function): (parametri) => corpul functiei
zona.addEventListener("mousemove", e => (zona.textContent = `x: ${e.offsetX}, y: ${e.offsetY}`));
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
zona.addEventListener("dblclick", () => afiseazaRezultat("dblclick pe zonă"));
document
  .getElementById("t")
  // .key = tasta apasata
  // .code = codul tastei apasate / codul erorii
  .addEventListener("keydown", e => afiseazaRezultat("Tastă:", e.key, "| cod:", e.code));
document
  .getElementById("t")
  // .target = elementul pe care s-a produs evenimentul
  // .value = valoarea campului / elementului
  .addEventListener("input", e => (document.getElementById("eco").textContent = e.target.value));
document.getElementById("f").addEventListener("submit", e => {
  // .preventDefault() = opreste actiunea implicita a evenimentului
  e.preventDefault();
  afiseazaRezultat("submit oprit cu preventDefault");
});
