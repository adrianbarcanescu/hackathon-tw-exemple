// 151 - Exemple cu obiecte: Fiecare element HTML este un obiect DOM cu proprietati si metode proprii: anchor (href), button (disabled), image (width), video (play/pause), table (rows, insertRow).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .href = adresa legaturii / adresa completa a paginii
afiseazaRezultat("a.href:", document.getElementById("a").href);
// .width = latimea
// || = SAU logic
afiseazaRezultat("img.width:", document.getElementById("img").width || "(se încarcă)");
// const = declara o constanta (nu poate fi reatribuita)
const tabel = document.getElementById("t");
// function = defineste o functie (bloc de cod reutilizabil)
// adaugaRand = numele functiei/metodei definite aici; in paranteze sunt parametrii
function adaugaRand() {
  // .createElement(tag) = creeaza un element HTML nou
  const r = document.createElement("tr");
  const c = document.createElement("td");
  // .textContent = textul din interiorul elementului
  // .rows = randurile tabelului / textarea
  // .length = lungimea (numarul de caractere sau de elemente)
  c.textContent = "Rând " + (tabel.rows.length + 1);
  // .appendChild(nod) = adauga nodul ca ultim copil
  r.appendChild(c);
  tabel.appendChild(r);
}
const video = document.getElementById("v");
// joaca = numele functiei/metodei definite aici; in paranteze sunt parametrii
function joaca() {
  // .paused = true daca redarea este oprita
  // .play() = porneste redarea
  // .pause() = opreste redarea
  // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
  video.paused ? video.play() : video.pause();
}
