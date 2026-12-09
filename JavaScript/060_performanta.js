// 060 - Performanta JavaScript: Performanta: scoate din bucle calculele repetate, acceseaza DOM-ul cat mai rar, construieste HTML-ul o singura data, evita variabilele inutile. Exemplul masoara diferenta.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// lent = numele functiei/metodei definite aici; in paranteze sunt parametrii
function lent() {
  // const = declara o constanta (nu poate fi reatribuita)
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  const ul = document.getElementById("lista");
  // .innerHTML = continutul HTML din interiorul elementului
  ul.innerHTML = "";
  // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
  // for = bucla care repeta un bloc de cod
  // let = declara o variabila vizibila doar in blocul { } curent
  // ++ / -- = creste / scade valoarea cu 1
  // += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
  for (let i = 0; i < 2000; i++) ul.innerHTML += `<li>${i}</li>`; // reconstruieste DOM-ul de 2000 ori
}
// rapid = numele functiei/metodei definite aici; in paranteze sunt parametrii
function rapid() {
  const ul = document.getElementById("lista");
  const parti = [];
  // .push(x) = adauga x la sfarsitul tabloului
  for (let i = 0, n = 2000; i < n; i++) parti.push(`<li>${i}</li>`); // lungimea calculata o data
  // .join(separator) = uneste elementele tabloului intr-un text
  ul.innerHTML = parti.join(""); // un singur acces la DOM
}
// of = parcurge valorile unui obiect iterabil in for...of
for (const f of [lent, rapid]) {
  // performance = masurarea timpului cu precizie mare
  // .now() = momentul curent, in milisecunde
  const t0 = performance.now();
  // f(...) = apeleaza functia f, definita in acest exemplu
  f();
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // .name = numele
  // .toFixed(n) = numarul ca text, cu n zecimale
  afiseazaRezultat(f.name + ":", (performance.now() - t0).toFixed(1), "ms");
}
