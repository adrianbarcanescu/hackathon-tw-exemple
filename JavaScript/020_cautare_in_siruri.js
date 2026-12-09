// 020 - Cautare in siruri: Cautare in siruri: indexOf, lastIndexOf, search (accepta regex), match, includes, startsWith, endsWith.

// afiseazaRezultat(...) = scrie valorile in caseta de pe pagina (id="out") si in consola
function afiseazaRezultat(...valori) {
  const text = valori.map(v => (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v))).join(" ");
  document.getElementById("out").textContent += text + "\n";
  console.log(text);
}

// let = declara o variabila vizibila doar in blocul { } curent
let text = "Te rog găsește unde apare „găsește”, apoi găsește din nou!";
// afiseazaRezultat(...) = scrie valorile in caseta <pre id="out"> (functia de la inceputul
// fisierului)
// .indexOf(x) = pozitia primei aparitii a lui x (-1 daca lipseste)
afiseazaRezultat("indexOf:", text.indexOf("găsește"));
// .lastIndexOf(x) = pozitia ultimei aparitii a lui x
afiseazaRezultat("lastIndexOf:", text.lastIndexOf("găsește"));
afiseazaRezultat("indexOf inexistent:", text.indexOf("xyz"));
// /.../ = expresie regulata (sablon de cautare in text); g = toate potrivirile, i = fara diferenta
// intre litere mari si mici
// .search = partea de dupa ? din adresa / cautare in text
afiseazaRezultat("search(/unde/):", text.search(/unde/));
// .match(regex) = potrivirile expresiei regulate
afiseazaRezultat("match /găs/g:", text.match(/găs/g));
// .includes(x) = true daca x se gaseste in tablou/text
afiseazaRezultat("includes:", text.includes("apoi"));
// .startsWith(x) = true daca textul incepe cu x
afiseazaRezultat("startsWith:", text.startsWith("Te"));
// .endsWith(x) = true daca textul se termina cu x
afiseazaRezultat("endsWith:", text.endsWith("!"));
// .length = lungimea (numarul de caractere sau de elemente)
afiseazaRezultat("match cu /g:", text.match(/găsește/g).length, "apariții");
