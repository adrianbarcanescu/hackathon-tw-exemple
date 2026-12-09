// 038 - Instructiunea switch: switch compara o expresie cu mai multe valori (case) folosind ===. break opreste executia; default se executa daca niciun case nu se potriveste.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Date = obiect pentru lucrul cu date calendaristice si ore
// .getDay() = ziua din saptamana (0-6; 0 = duminica)
const zile = new Date().getDay();
// let = declara o variabila vizibila doar in blocul { } curent
let zi;
// switch = alege un bloc de cod dupa valoarea unei expresii
switch (zile) {
  // case = o varianta din switch
  case 0:
    zi = "duminică";
    // break = iese din bucla sau din switch
    break;
  case 1:
    zi = "luni";
    break;
  case 2:
    zi = "marți";
    break;
  case 3:
    zi = "miercuri";
    break;
  case 4:
    zi = "joi";
    break;
  case 5:
    zi = "vineri";
    break;
  // default = varianta din switch folosita cand niciun case nu se potriveste
  default:
    zi = "sâmbătă";
}
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("Azi este", zi);

// Mai multe case-uri cu acelasi cod
switch (zile) {
  case 6:
  case 0:
    afiseazaRezultat("Este weekend!");
    break;
  default:
    afiseazaRezultat("Zi lucrătoare.");
}
