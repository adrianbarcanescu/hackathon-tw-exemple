// 049 - Domeniul de vizibilitate (scope): Domeniu (scope): global (vizibil peste tot), de functie (variabile locale), de bloc (let/const in { }). O variabila atribuita fara declarare devine globala (in modul nestrict) - de evitat.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let globala = "globală";
// function = defineste o functie (bloc de cod reutilizabil)
// f = numele functiei/metodei definite aici; in paranteze sunt parametrii
function f() {
  let locala = "locală";
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  afiseazaRezultat("în funcție:", globala, "și", locala);
}
// f(...) = apeleaza functia f, definita in acest exemplu
f();
// typeof = intoarce tipul unei valori, ca text
afiseazaRezultat("în afara funcției, locala:", typeof locala);
{
  // const = declara o constanta (nu poate fi reatribuita)
  const bloc = "de bloc";
  afiseazaRezultat("în bloc:", bloc);
}
afiseazaRezultat("în afara blocului:", typeof bloc);
