// 095 - Obiectul document: document este radacina paginii: gaseste elemente (getElementById, querySelectorAll), le creeaza (createElement) si ofera colectii (forms, images, links) si informatii (title, URL).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// document = obiectul care reprezinta pagina HTML (DOM)
// .title = titlul
afiseazaRezultat("title:", document.title);
// .URL = proprietate/metoda definita in acest exemplu
afiseazaRezultat("URL:", document.URL);
afiseazaRezultat(
  "nr. imagini:",
  // .images = colectia imaginilor din pagina
  // .length = lungimea (numarul de caractere sau de elemente)
  document.images.length,
  "| linkuri:",
  // .links = colectia legaturilor din pagina
  document.links.length,
  "| formulare:",
  // .forms = colectia formularelor din pagina
  document.forms.length
);
// .readyState = starea cererii (4 = terminata)
afiseazaRezultat("readyState:", document.readyState);
// .lastModified = data ultimei modificari a documentului
afiseazaRezultat("lastModified:", document.lastModified);
// .querySelectorAll(selector) = toate elementele care se potrivesc selectorului CSS
afiseazaRezultat("querySelectorAll('p'):", document.querySelectorAll("p").length, "paragrafe");
