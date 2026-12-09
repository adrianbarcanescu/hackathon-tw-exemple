// 140 - JSON si serverul: Schimb de date cu serverul: trimiti JSON.stringify(obiect), primesti text si faci JSON.parse. Exemplu: incarcarea fisierului json_demo.txt, salvarea in localStorage si citirea inapoi.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// async = functia lucreaza asincron si intoarce un Promise
// function = defineste o functie (bloc de cod reutilizabil)
// primeste = numele functiei/metodei definite aici; in paranteze sunt parametrii
async function primeste() {
  // try = bloc de cod testat pentru erori
  try {
    // const = declara o constanta (nu poate fi reatribuita)
    // await = asteapta rezultatul unui Promise
    // fetch(url) = trimite o cerere HTTP si intoarce un Promise cu raspunsul
    const r = await fetch("../assets/json_demo.txt");
    // JSON = obiect pentru conversia intre text JSON si obiecte JavaScript
    // .parse(text) = transforma textul (JSON sau data) intr-o valoare
    // .text() = citeste corpul raspunsului ca text
    const obj = JSON.parse(await r.text()); // textul primit -> obiect
    // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
    // fisierului)
    // .name = numele
    // .age = proprietate a obiectului
    afiseazaRezultat("Primit de la server:", obj.name, obj.age);
  // catch = bloc care trateaza eroarea aparuta in try
  } catch {
    afiseazaRezultat(
      "Eroare – deschide pagina printr-un server local (ex. python -m http.server)."
    );
  }
}
// trimite = numele functiei/metodei definite aici; in paranteze sunt parametrii
function trimite() {
  const date = { nume: "Ana", varsta: 25 };
  // .stringify(obiect) = transforma obiectul in text JSON
  const text = JSON.stringify(date); // obiect -> text, gata de trimis
  afiseazaRezultat("Ar fi trimis la server:", text);
  // localStorage = stocare in browser fara data de expirare
  // .setItem(cheie, valoare) = salveaza o valoare
  localStorage.setItem("testJSON", text); // stocare locala, tot ca text
  // .getItem(cheie) = citeste valoarea salvata
  // .nume = proprietate/metoda definita in acest exemplu
  afiseazaRezultat("Citit din localStorage:", JSON.parse(localStorage.getItem("testJSON")).nume);
}
