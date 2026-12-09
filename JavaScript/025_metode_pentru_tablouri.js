// 025 - Metode pentru tablouri: Metode: join, toString, pop, push, shift, unshift, concat, slice, splice, flat, indexOf, includes, at. Unele modifica tabloul (push, splice), altele intorc unul nou (slice, concat).

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// const = declara o constanta (nu poate fi reatribuita)
const f = ["Banană", "Portocală", "Măr", "Mango"];
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .join(separator) = uneste elementele tabloului intr-un text
afiseazaRezultat("join:", f.join(" * "));
// .pop() = scoate ultimul element al tabloului
afiseazaRezultat("pop:", f.pop(), "→", f);
// .push(x) = adauga x la sfarsitul tabloului
afiseazaRezultat("push:", f.push("Kiwi"), "→", f);
// .shift() = scoate primul element al tabloului
afiseazaRezultat("shift:", f.shift(), "→", f);
// .unshift(x) = adauga x la inceputul tabloului
afiseazaRezultat("unshift:", f.unshift("Lămâie"), "→", f);
// .concat(...) = uneste tablouri sau texte
afiseazaRezultat("concat:", f.concat(["Pară"]));
// .slice(start, sfarsit) = copiaza o portiune (fara sa modifice originalul)
afiseazaRezultat("slice(1, 3):", f.slice(1, 3));
// .splice(pozitie, nrSterse, ...adaugate) = sterge/adauga elemente in tablou
f.splice(2, 0, "Prună", "Cireașă"); // la pozitia 2, sterge 0, adauga 2
afiseazaRezultat("splice:", f);
afiseazaRezultat("concat:", [1, 2].concat([3, 4]));
afiseazaRezultat(
  "indexOf('Măr'):",
  // .indexOf(x) = pozitia primei aparitii a lui x (-1 daca lipseste)
  f.indexOf("Măr"),
  "| includes:",
  // .includes(x) = true daca x se gaseste in tablou/text
  f.includes("Kiwi"),
  "| at(-1):",
  // .at(i) = elementul de la pozitia i (i negativ numara de la sfarsit)
  f.at(-1)
);
