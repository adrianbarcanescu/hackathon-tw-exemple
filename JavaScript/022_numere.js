// 022 - Numere JavaScript: Un singur tip numeric (virgula mobila pe 64 de biti), precis pana la 15 cifre. NaN = "nu e numar"; Infinity apare la depasire sau impartire la 0; 0x = hexazecimal.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat(3.14, 34, 123e5, 123e-5);
afiseazaRezultat("precizie:", 999999999999999, 9999999999999999);
afiseazaRezultat("0.1 + 0.2 =", 0.1 + 0.2, "| corect:", (0.1 * 10 + 0.2 * 10) / 10);
afiseazaRezultat("'10' + 20 =", "10" + 20, "| '100' / '10' =", "100" / "10");
// isNaN(x) = verifica daca x nu este un numar
afiseazaRezultat("100 / 'Mere' =", 100 / "Mere", "| isNaN:", isNaN(100 / "Mere"));
afiseazaRezultat("2 / 0 =", 2 / 0, "| -2 / 0 =", -2 / 0);
afiseazaRezultat("0xFF =", 0xff);
// .toString() = transforma valoarea in text
afiseazaRezultat("255 în baza 2:", (255).toString(2));
