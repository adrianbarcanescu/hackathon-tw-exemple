// 078 - Referinta canvas: Referinta canvas: proprietati (fillStyle, strokeStyle, lineWidth, font, shadowBlur, globalAlpha) si metode (fillRect, arc, bezierCurveTo, drawImage, translate, rotate, save/restore).

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .getContext("2d") = obiectul de desenare 2D al canvas-ului
const ctx = document.getElementById("c").getContext("2d");

// Umbre si transparenta
// .shadowColor = culoarea umbrei
ctx.shadowColor = "gray";
// .shadowBlur = estomparea umbrei
ctx.shadowBlur = 10;
// .globalAlpha = transparenta desenului
ctx.globalAlpha = 0.8;
// .fillStyle = culoarea de umplere
ctx.fillStyle = "orange";
// .fillRect(x, y, l, i) = deseneaza un dreptunghi plin
ctx.fillRect(20, 20, 100, 60);
ctx.shadowBlur = 0;
ctx.globalAlpha = 1;

// Curba Bezier, cu grosime si capete rotunde
// .lineWidth = grosimea liniei
ctx.lineWidth = 6;
// .lineCap = forma capetelor liniei
ctx.lineCap = "round";
// .strokeStyle = culoarea liniei
ctx.strokeStyle = "teal";
// .beginPath() = incepe un traseu nou
ctx.beginPath();
// .moveTo(x, y) = muta creionul fara sa deseneze
ctx.moveTo(150, 80);
// .bezierCurveTo(...) = curba Bezier
ctx.bezierCurveTo(190, 0, 260, 140, 300, 40);
// .stroke() = deseneaza conturul traseului
ctx.stroke();

// Transformari: save -> translate/rotate -> desen -> restore
// .save() = salveaza starea desenului
ctx.save();
// .translate(x, y) = muta originea desenului
ctx.translate(360, 60);
// .rotate(unghi) = roteste desenul
// Math = obiect cu constante si functii matematice
// .PI = numarul pi (3.14159...)
ctx.rotate(Math.PI / 6);
ctx.fillStyle = "crimson";
ctx.fillRect(-25, -25, 50, 50);
// .restore() = reface starea salvata
ctx.restore();

// Imagine (desenata dupa ce s-a incarcat)
// new = creeaza un obiect nou cu ajutorul unui constructor
// Image = creeaza un element <img> din cod
const img = new Image();
// .onload = functia rulata cand incarcarea s-a terminat
// .drawImage(img, x, y) = deseneaza o imagine
// => = functie sageata (arrow function): (parametri) => corpul functiei
img.onload = () => ctx.drawImage(img, 20, 110, 105, 100);
// .src = adresa resursei
img.src = "../assets/img_smallflower.jpg";

// Text cu contur
// .font = fontul textului
ctx.font = "bold 30px Arial";
ctx.lineWidth = 1;
ctx.strokeStyle = "black";
// .strokeText(text, x, y) = scrie conturul textului
ctx.strokeText("Canvas API", 160, 180);
