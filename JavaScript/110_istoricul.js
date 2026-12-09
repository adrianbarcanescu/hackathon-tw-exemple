// 110 - Obiectul history: window.history pastreaza paginile vizitate in tab: back() (inapoi), forward() (inainte), go(n), length.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// history = istoricul de navigare al tab-ului
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("history.length:", history.length);
