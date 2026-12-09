// 007 - Comentarii JavaScript: // comentariu pe o linie; /* ... */ comentariu pe mai multe linii. Comentariile explica codul sau il dezactiveaza temporar.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// Declaram o variabila
// let = declara o variabila vizibila doar in blocul { } curent
let x = 5; // comentariu la sfarsit de linie

/*
      Comentariu pe mai multe linii:
      calculăm dublul lui x
    */
let y = x * 2;
// y = y * 100;   <- linie dezactivata
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("y =", y);
