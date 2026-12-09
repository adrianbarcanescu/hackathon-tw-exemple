// 019 - Metode pentru siruri: Metode pentru siruri: slice, substring, toUpperCase, toLowerCase, concat, trim, padStart, charAt, at, split, replace (cu /g pentru toate aparitiile), repeat. Sirurile sunt imutabile: metodele intorc siruri noi.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let text = "  Măr, Banană, Kiwi  ";
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .trim() = elimina spatiile de la inceput si sfarsit
afiseazaRezultat("trim:", "[" + text.trim() + "]");
let t = text.trim();
// .slice(start, sfarsit) = copiaza o portiune (fara sa modifice originalul)
afiseazaRezultat("slice(5, 11):", t.slice(5, 11));
// .substring(start, sfarsit) = portiune din text
afiseazaRezultat("substring(0, 3):", t.substring(0, 3));
// .toUpperCase() = transforma textul in litere mari
// .toLowerCase() = transforma textul in litere mici
afiseazaRezultat("upper/lower:", t.toUpperCase(), "|", t.toLowerCase());
// .charAt(i) = caracterul de la pozitia i
// .at(i) = elementul de la pozitia i (i negativ numara de la sfarsit)
afiseazaRezultat("charAt(0):", t.charAt(0), "| at(-1):", t.at(-1));
// .split(separator) = imparte textul intr-un tablou
afiseazaRezultat("split:", t.split(", "));
// .replace(cauta, inlocuieste) = inlocuieste prima potrivire
afiseazaRezultat("replace:", t.replace("Kiwi", "Ananas"));
// /.../ = expresie regulata (sablon de cautare in text); g = toate potrivirile, i = fara diferenta
// intre litere mari si mici
afiseazaRezultat("replace cu /g:", "a-b-c".replace(/-/g, "+"));
// .padStart(lungime, caracter) = completeaza textul la inceput
afiseazaRezultat("padStart:", "5".padStart(3, "0"));
// .repeat(n) = repeta textul de n ori
afiseazaRezultat("repeat:", "ha".repeat(3));
// .concat(...) = uneste tablouri sau texte
afiseazaRezultat("concat:", "Ion".concat(" ", "Pop"));
