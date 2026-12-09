// 144 - Selectori - jQuery si JavaScript: Selectarea elementelor: jQuery foloseste $("selector"); JavaScript simplu foloseste getElementById, getElementsByTagName/ClassName si querySelectorAll. Echivalentul jQuery este in comentarii.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// jQuery: $("#id01")
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .textContent = textul din interiorul elementului
afiseazaRezultat("După id:", document.getElementById("id01").textContent);
// jQuery: $("p")
// .getElementsByTagName(tag) = toate elementele cu acel tag
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("După tag:", document.getElementsByTagName("p").length, "paragrafe");
// jQuery: $(".intro")
// .getElementsByClassName(clasa) = toate elementele cu acea clasa
afiseazaRezultat("După clasă:", document.getElementsByClassName("intro").length, "elemente .intro");
// jQuery: $("p.intro")
afiseazaRezultat(
  "După selector CSS:",
  // .querySelectorAll(selector) = toate elementele care se potrivesc selectorului CSS
  document.querySelectorAll("p.intro").length,
  "paragrafe p.intro"
);
