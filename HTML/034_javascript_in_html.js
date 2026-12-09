// 034 - JavaScript in HTML: <script> contine sau incarca (src="...") cod JavaScript. <noscript> afiseaza continut alternativ daca JavaScript este dezactivat.

// JavaScript poate modifica continutul, stilurile si atributele
// function = defineste o functie (bloc de cod reutilizabil)
// schimba = numele functiei/metodei definite aici; in paranteze sunt parametrii
function schimba() {
  // const = declara o constanta (nu poate fi reatribuita)
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  const p = document.getElementById("demo");
  // .innerHTML = continutul HTML din interiorul elementului
  p.innerHTML = "Salut JavaScript!";
  // .style = stilurile CSS inline ale elementului
  // .color = culoarea textului
  p.style.color = "red";
}
// aprinde = numele functiei/metodei definite aici; in paranteze sunt parametrii
function aprinde() {
  const img = document.getElementById("bec");
  // .src = adresa resursei
  // .includes(x) = true daca x se gaseste in tablou/text
  // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
  img.src = img.src.includes("bulboff") ? "../assets/pic_bulbon.gif" : "../assets/pic_bulboff.gif";
}
