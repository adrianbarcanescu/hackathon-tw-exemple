// 150 - Exemple pentru input: Lucrul cu campurile de formular: citire value, checked, dezactivare si validare simpla.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// function = defineste o functie (bloc de cod reutilizabil)
// citeste = numele functiei/metodei definite aici; in paranteze sunt parametrii
function citeste() {
  // const = declara o constanta (nu poate fi reatribuita)
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .forms = colectia formularelor din pagina
  // .f = proprietate/metoda definita in acest exemplu
  const f = document.forms.f;
  // afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
  // fisierului)
  // .nume = proprietate a obiectului
  // .value = valoarea campului / elementului
  afiseazaRezultat("Text:", f.nume.value);
  // .abonat = proprietate a obiectului
  // .checked = true daca campul este bifat
  afiseazaRezultat("Checkbox:", f.abonat.checked);
  // .culoare = proprietate a obiectului
  afiseazaRezultat("Radio:", f.culoare.value);
  // .oras = proprietate a obiectului
  afiseazaRezultat("Select:", f.oras.value);
  // .nivel = proprietate a obiectului
  afiseazaRezultat("Interval:", f.nivel.value);
}
// comuta = numele functiei/metodei definite aici; in paranteze sunt parametrii
function comuta() {
  const f = document.forms.f;
  // .disabled = true daca elementul este dezactivat
  f.nume.disabled = !f.nume.disabled;
}
