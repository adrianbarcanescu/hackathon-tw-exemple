// 157 - Certificat JavaScript: Pagina de certificare W3Schools descrie un examen online. Exemplul genereaza un certificat simplu pe baza numelui si a punctajului, desenat pe un canvas si descarcabil ca imagine.

// function = defineste o functie (bloc de cod reutilizabil)
// genereaza = numele functiei/metodei definite aici; in paranteze sunt parametrii
function genereaza() {
  // const = declara o constanta (nu poate fi reatribuita)
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  // .value = valoarea campului / elementului
  // || = SAU logic
  const nume = document.getElementById("nume").value || "Participant";
  // Number(x) = converteste x in numar
  const scor = Number(document.getElementById("scor").value);
  const c = document.getElementById("cert"),
    // .getContext("2d") = obiectul de desenare 2D al canvas-ului
    ctx = c.getContext("2d");
  // .fillStyle = culoarea de umplere
  ctx.fillStyle = "#fffbe6";
  // .fillRect(x, y, l, i) = deseneaza un dreptunghi plin
  // .width = latimea
  // .height = inaltimea
  ctx.fillRect(0, 0, c.width, c.height);
  // .strokeStyle = culoarea liniei
  ctx.strokeStyle = "#04AA6D";
  // .lineWidth = grosimea liniei
  ctx.lineWidth = 8;
  // .strokeRect(x, y, l, i) = deseneaza conturul unui dreptunghi
  ctx.strokeRect(10, 10, c.width - 20, c.height - 20);
  ctx.fillStyle = "#333";
  // .textAlign = alinierea textului
  ctx.textAlign = "center";
  // .font = fontul textului
  ctx.font = "bold 26px sans-serif";
  // .fillText(text, x, y) = scrie text plin
  ctx.fillText("Certificat JavaScript", c.width / 2, 70);
  ctx.font = "20px sans-serif";
  ctx.fillText(nume, c.width / 2, 120);
  ctx.font = "16px sans-serif";
  ctx.fillText(
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
    scor >= 75 ? `a promovat cu ${scor}%` : `punctaj ${scor}% (minim 75% pentru promovare)`,
    c.width / 2,
    155
  );
  // new = creeaza un obiect nou cu ajutorul unui constructor
  // Date = obiect pentru lucrul cu date calendaristice si ore
  // .toDateString() = data intr-un format citibil
  ctx.fillText(new Date().toDateString(), c.width / 2, 190);
  // .href = adresa legaturii / adresa completa a paginii
  // .toDataURL() = imaginea canvas-ului ca adresa data:
  document.getElementById("desc").href = c.toDataURL("image/png");
}
// genereaza(...) = apeleaza functia genereaza, definita in acest exemplu
genereaza();
