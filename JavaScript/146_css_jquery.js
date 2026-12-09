// 146 - Stiluri CSS - jQuery si JavaScript: Modificarea stilurilor. jQuery: $("#demo").css("color","red"), .css("font-size","35px"). JavaScript: element.style.proprietate (cu numele in camelCase), plus classList pentru clase.

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const el = document.getElementById("demo");
// function = defineste o functie (bloc de cod reutilizabil)
// culoare = numele functiei/metodei definite aici; in paranteze sunt parametrii
function culoare() {
  // .style = stilurile CSS inline ale elementului
  // .color = culoarea textului
  el.style.color = "red";
} // $("#demo").css("color", "red")
// marime = numele functiei/metodei definite aici; in paranteze sunt parametrii
function marime() {
  // .fontSize = marimea fontului (font-size in CSS)
  el.style.fontSize = "35px";
} // $("#demo").css("font-size", "35px")
// clasa = numele functiei/metodei definite aici; in paranteze sunt parametrii
function clasa() {
  // if = executa blocul doar daca conditia este adevarata
  // .getAttribute(nume) = valoarea unui atribut
  // === = egalitate stricta (aceeasi valoare si acelasi tip)
  if (el.getAttribute("class") === "evidentiat") {
    // .setAttribute(nume, valoare) = seteaza un atribut
    el.setAttribute("class", "");
  // else = blocul executat cand conditia din if este falsa
  } else {
    el.setAttribute("class", "evidentiat");
  }
} // $("#demo").toggleClass("evidentiat")
// reseteaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function reseteaza() {
  // .removeAttribute(nume) = elimina un atribut
  el.removeAttribute("style");
  el.setAttribute("class", "");
}
