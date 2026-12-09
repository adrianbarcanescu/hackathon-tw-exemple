// 031 - Metode get pentru data: getFullYear, getMonth (0-11), getDate (1-31), getDay (0 = duminica), getHours, getMinutes, getSeconds, getMilliseconds, getTime (ms din 1970); variantele getUTC...

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
const d = new Date();
const zile = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"];
const luni = ["ian", "feb", "mar", "apr", "mai", "iun", "iul", "aug", "sep", "oct", "noi", "dec"];
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .getFullYear() = anul (4 cifre)
afiseazaRezultat("getFullYear:", d.getFullYear());
// .getMonth() = luna (0-11; 0 = ianuarie)
afiseazaRezultat("getMonth:", d.getMonth(), "→", luni[d.getMonth()]);
// .getDate() = ziua din luna (1-31)
afiseazaRezultat("getDate:", d.getDate());
// .getDay() = ziua din saptamana (0-6; 0 = duminica)
afiseazaRezultat("getDay:", d.getDay(), "→", zile[d.getDay()]);
afiseazaRezultat(
  "ora:",
  // .getHours() = ora (0-23)
  d.getHours() +
    ":" +
    // String(x) = converteste x in text
    // .getMinutes() = minutele (0-59)
    // .padStart(lungime, caracter) = completeaza textul la inceput
    String(d.getMinutes()).padStart(2, "0") +
    ":" +
    // .getSeconds() = secundele (0-59)
    String(d.getSeconds()).padStart(2, "0")
);
// .getTime() = milisecunde trecute de la 1 ianuarie 1970
afiseazaRezultat("getTime:", d.getTime());
// .getUTCHours() = ora in timp universal (UTC)
afiseazaRezultat("getUTCHours:", d.getUTCHours());
