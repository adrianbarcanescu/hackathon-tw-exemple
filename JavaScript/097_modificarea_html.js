// 097 - Modificarea HTML: Modificarea continutului: innerHTML (HTML), textContent (text); modificarea atributelor: element.atribut = valoare sau setAttribute.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .innerHTML = continutul HTML din interiorul elementului
document.getElementById("p1").innerHTML = "Conținut <i>nou</i>";
// .textContent = textul din interiorul elementului
document.getElementById("p2").textContent = "Text simplu: <i> nu este interpretat";
// const = declara o constanta (nu poate fi reatribuita)
const img = document.getElementById("img");
// .src = adresa resursei
img.src = "../assets/img_smallflower.jpg"; // schimbare atribut
// .setAttribute(nume, valoare) = seteaza un atribut
img.setAttribute("alt", "Floare");
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .getAttribute(nume) = valoarea unui atribut
afiseazaRezultat("src nou:", img.getAttribute("src"));
