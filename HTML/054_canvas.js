// 054 - Canvas HTML: <canvas> este o suprafata de desen; desenarea se face cu JavaScript prin contextul 2D: linii, forme, text, gradiente, imagini.

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
// .getContext("2d") = obiectul de desenare 2D al canvas-ului
const ctx = document.getElementById("panza").getContext("2d");

// Dreptunghi plin
// .fillStyle = culoarea de umplere
ctx.fillStyle = "#ff6347";
// .fillRect(x, y, l, i) = deseneaza un dreptunghi plin
ctx.fillRect(10, 10, 120, 70);

// Linie
// .beginPath() = incepe un traseu nou
ctx.beginPath();
// .moveTo(x, y) = muta creionul fara sa deseneze
ctx.moveTo(150, 10);
// .lineTo(x, y) = linie pana la punctul dat
ctx.lineTo(390, 80);
// .stroke() = deseneaza conturul traseului
ctx.stroke();

// Cerc: arc(x, y, raza, unghi_start, unghi_final)
ctx.beginPath();
// .arc(x, y, r, start, sfarsit) = arc de cerc
// Math = obiect cu constante si functii matematice
// .PI = numarul pi (3.14159...)
ctx.arc(70, 150, 50, 0, 2 * Math.PI);
ctx.stroke();

// Gradient liniar
// .createLinearGradient(x0, y0, x1, y1) = degrade liniar
const grd = ctx.createLinearGradient(150, 0, 390, 0);
// .addColorStop(pozitie, culoare) = adauga o culoare in degrade
grd.addColorStop(0, "red");
grd.addColorStop(1, "white");
ctx.fillStyle = grd;
ctx.fillRect(150, 110, 240, 40);

// Text
ctx.fillStyle = "black";
// .font = fontul textului
ctx.font = "24px Arial";
// .fillText(text, x, y) = scrie text plin
ctx.fillText("Salut Canvas", 170, 200);
