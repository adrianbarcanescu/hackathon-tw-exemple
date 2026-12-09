// 088 - Metode statice: Metodele static apartin clasei, nu obiectelor: se apeleaza Clasa.metoda(). Sunt folosite pentru functii utilitare legate de clasa.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// class = defineste o clasa (sablon pentru obiecte)
class Temperatura {
  // static = metoda/proprietate a clasei, nu a obiectelor create
  static inFahrenheit(c) {
    // return = intoarce rezultatul functiei si o opreste
    return (c * 9) / 5 + 32;
  }
  static zeroAbsolut = -273.15; // proprietate statica
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .inFahrenheit = proprietate a obiectului
afiseazaRezultat("25°C =", Temperatura.inFahrenheit(25), "°F");
// .zeroAbsolut = proprietate a obiectului
afiseazaRezultat("zero absolut:", Temperatura.zeroAbsolut);
// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Temperatura(...) = apeleaza functia Temperatura, definita in acest exemplu
const t = new Temperatura();
// typeof = intoarce tipul unei valori, ca text
afiseazaRezultat("pe obiect nu există:", typeof t.inFahrenheit);
