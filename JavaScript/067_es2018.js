// 067 - JavaScript ES2018: ES2018: iterare asincrona (for await...of), Promise.finally, rest/spread pentru obiecte, imbunatatiri RegExp (grupuri cu nume, flag s, lookbehind).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
// .rest = proprietate/metoda definita in acest exemplu
// ... = operatorul spread/rest: desface un tablou/obiect in elemente sau aduna argumentele intr-un
// tablou
const { x, ...rest } = { x: 1, y: 2, z: 3 }; // rest in obiect
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
afiseazaRezultat("rest:", rest, "| spread:", { ...rest, w: 4 });

// /.../ = expresie regulata (sablon de cautare in text); g = toate potrivirile, i = fara diferenta
// intre litere mari si mici
// .match(regex) = potrivirile expresiei regulate
// .groups = grupurile cu nume ale potrivirii
const data = "2026-12-04".match(/(?<an>\d{4})-(?<luna>\d{2})-(?<zi>\d{2})/).groups; // grupuri cu nume
// .an = proprietate a obiectului
// .luna = proprietate a obiectului
// .zi = proprietate a obiectului
afiseazaRezultat("grupuri:", data.an, data.luna, data.zi);
// .test(text) = true daca expresia regulata se potriveste
afiseazaRezultat("flag s (. include \\n):", /a.b/s.test("a\nb"));
afiseazaRezultat("lookbehind:", "Preț: $30".match(/(?<=\$)\d+/)[0]);

// Promise = obiect pentru un rezultat care va veni mai tarziu
// .resolve(x) = rezolva Promise-ul cu succes
// .finally(f) = ruleaza f la final, indiferent de rezultat
// => = functie sageata (arrow function): (parametri) => corpul functiei
Promise.resolve("ok").finally(() => afiseazaRezultat("finally rulează mereu"));
// async = functia lucreaza asincron si intoarce un Promise
// function = defineste o functie (bloc de cod reutilizabil)
async function* generator() {
  // yield = intoarce urmatoarea valoare dintr-o functie generator
  yield 1;
  yield 2;
}
(async () => {
  // for = bucla care repeta un bloc de cod
  // await = asteapta rezultatul unui Promise
  // of = parcurge valorile unui obiect iterabil in for...of
  for await (const v of generator()) afiseazaRezultat("for await:", v);
})();
