// 002 - Introducere in JavaScript: JavaScript poate schimba continutul HTML, atributele, stilurile si poate ascunde/afisa elemente.

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const p = document.getElementById("demo");
// function = defineste o functie (bloc de cod reutilizabil)
// continut = numele functiei/metodei definite aici; in paranteze sunt parametrii
function continut() {
  // .innerHTML = continutul HTML din interiorul elementului
  p.innerHTML = "Conținut schimbat!";
}
// stil = numele functiei/metodei definite aici; in paranteze sunt parametrii
function stil() {
  // .style = stilurile CSS inline ale elementului
  // .fontSize = marimea fontului (font-size in CSS)
  p.style.fontSize = "30px";
  // .color = culoarea textului
  p.style.color = "red";
}
// ascunde = numele functiei/metodei definite aici; in paranteze sunt parametrii
function ascunde() {
  // .display = proprietatea CSS display
  p.style.display = "none";
}
// arata = numele functiei/metodei definite aici; in paranteze sunt parametrii
function arata() {
  p.style.display = "block";
}
// aprinde = numele functiei/metodei definite aici; in paranteze sunt parametrii
function aprinde() {
  // .src = adresa resursei
  document.getElementById("bec").src = "../assets/pic_bulbon.gif";
} // atribut
