//2.Functii
function aduna(a, b) {
  return a + b;
}
const suma = aduna(5, 10);
console.log(suma);

function calculeazaMedia(n1, n2, n3, n4) {
  return (n1 + n2 + n3 + n4) / 4;
}
console.log(calculeazaMedia(9, 8, 7, 9));

//3.Domeniul de vizibilitate a variabilelor

const mesaj = "vizibil peste tot";

function test() {
  const local = "vizibil doar în funcție";
  console.log(mesaj);
  console.log(local);
}
console.log(test());

salutare(); // funcționează
function salutare() {
  console.log("Salutare!");
}
// copie(); // Eroare: Cannot access 'copie' before initialization;
const copie = () => console.log("Copie");

const lista = ["mere", "banane", "cireșe"];
lista.push("portocale"); // ["mere", "banane", "cireșe", "portocale"]
console.log(lista); // ["mere", "banane", "cireșe", "portocale"]
lista.pop(); // ["mere", "banane", "cireșe"]
console.log(lista); // ["mere", "banane", "cireșe"]
lista.unshift("kiwi"); // ["kiwi", "mere", "banane", "cireșe"]
console.log(lista); // ["kiwi", "mere", "banane", "cireșe"]
lista.shift(); // ["mere", "banane", "cireșe"]
console.log(lista); // ["mere", "banane", "cireșe"]
console.log(lista.includes("banane")); // true
console.log(lista.indexOf("cireșe")); // 2
console.log(lista.slice(0, 2)); // ["mere", "banane"]
lista.splice(1, 1); // elimină "banane"
console.log(lista); // ["mere", "cireșe"]
