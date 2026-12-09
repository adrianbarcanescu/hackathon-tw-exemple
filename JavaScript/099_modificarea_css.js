// 099 - Modificarea CSS: element.style.proprietate = valoare schimba stilul inline (proprietati in camelCase: backgroundColor); classList.add/remove/toggle schimba clasele (metoda preferata).

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const p = document.getElementById("p");
// function = defineste o functie (bloc de cod reutilizabil)
// rosu = numele functiei/metodei definite aici; in paranteze sunt parametrii
function rosu() {
  // .style = stilurile CSS inline ale elementului
  // .color = culoarea textului
  p.style.color = "red";
  // .fontSize = marimea fontului (font-size in CSS)
  p.style.fontSize = "24px";
}
// evidentiere = numele functiei/metodei definite aici; in paranteze sunt parametrii
function evidentiere() {
  // if = executa blocul doar daca conditia este adevarata
  // .getAttribute(nume) = valoarea unui atribut
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  if (p.getAttribute("class") === "evidentiat") {
    // .setAttribute(nume, valoare) = seteaza un atribut
    p.setAttribute("class", "");
  // else = blocul executat cand conditia din if este falsa
  } else {
    p.setAttribute("class", "evidentiat");
  }
}
// ascunde = numele functiei/metodei definite aici; in paranteze sunt parametrii
function ascunde() {
  // .visibility = proprietatea CSS visibility
  // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
  p.style.visibility = p.style.visibility === "hidden" ? "visible" : "hidden";
}
