// 032 - Metode set pentru data: setFullYear, setMonth, setDate, setHours... modifica o data. setDate(zi + n) aduna zile (lunile se ajusteaza automat); datele se pot compara direct.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
const d = new Date(2026, 0, 30);
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .toDateString() = data intr-un format citibil
afiseazaRezultat("inițial:", d.toDateString());
// .setDate(zi) = seteaza ziua din luna
// .getDate() = ziua din luna (1-31)
d.setDate(d.getDate() + 5); // aduna 5 zile -> trece in februarie
afiseazaRezultat("+5 zile:", d.toDateString());
// .setFullYear(an) = seteaza anul
d.setFullYear(2030, 5, 15);
afiseazaRezultat("setFullYear(2030, 5, 15):", d.toDateString());
// .setHours(ora) = seteaza ora
d.setHours(14, 30);
// .toString() = transforma valoarea in text
afiseazaRezultat("setHours(14, 30):", d.toString());

const azi = new Date(),
  // .getFullYear() = anul (4 cifre)
  revelion = new Date(azi.getFullYear() + 1, 0, 1);
afiseazaRezultat(
  azi < revelion
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // Math = obiect cu constante si functii matematice
    // .ceil(x) = rotunjeste in sus
    ? `Mai sunt ${Math.ceil((revelion - azi) / 86400000)} zile până la Anul Nou.`
    : "La mulți ani!"
);
