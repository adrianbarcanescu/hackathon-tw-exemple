// 101 - Evenimente DOM: Evenimente DOM: onclick, onload, onchange, onmouseover/onmouseout, onmousedown/onmouseup, onfocus. Se pot atribui din HTML (atribut) sau din JavaScript (element.onclick = functie).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// => = functie sageata (arrow function): (parametri) => corpul functiei
const jurnal = t => afiseazaRezultat(t);
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .onchange = functia rulata la schimbarea valorii
// function = defineste o functie (bloc de cod reutilizabil)
document.getElementById("camp").onchange = function () {
  // this = obiectul curent (cel care apeleaza codul)
  // .value = valoarea campului / elementului
  // .toUpperCase() = transforma textul in litere mari
  this.value = this.value.toUpperCase();
  // jurnal(...) = apeleaza functia jurnal, definita in acest exemplu
  jurnal("onchange → majuscule");
};
const cutie = document.getElementById("cutie");
// .onmouseover = functia rulata cand mouse-ul intra peste element
cutie.onmouseover = () => {
  // .textContent = textul din interiorul elementului
  cutie.textContent = "Mulțumesc!";
};
// .onmouseout = functia rulata cand mouse-ul iese
cutie.onmouseout = () => {
  cutie.textContent = "Treci cu mouse-ul";
};
// .onmousedown = functia rulata la apasarea butonului mouse-ului
cutie.onmousedown = () => {
  // .style = stilurile CSS inline ale elementului
  // .background = fundalul
  cutie.style.background = "#1ec5e5";
};
// .onmouseup = functia rulata la eliberarea butonului mouse-ului
cutie.onmouseup = () => {
  cutie.style.background = "#d94a38";
};
// window = obiectul fereastra browserului (obiectul global)
// .onload = functia rulata cand incarcarea s-a terminat
window.onload = () => jurnal("onload: pagina s-a încărcat");
