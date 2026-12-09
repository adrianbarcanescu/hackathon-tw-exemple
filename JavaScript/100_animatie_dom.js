// 100 - Animatie DOM: Animatie cu JavaScript: schimbam treptat stilul unui element la intervale scurte. setInterval() repeta pasii animatiei la fiecare 10 milisecunde.

// let = declara o variabila vizibila doar in blocul { } curent
// null = valoare goala, setata intentionat
let id = null;
// function = defineste o functie (bloc de cod reutilizabil)
// misca = numele functiei/metodei definite aici; in paranteze sunt parametrii
function misca() {
  // const = declara o constanta (nu poate fi reatribuita)
  // document = obiectul care reprezinta pagina HTML (DOM)
  // .getElementById(id) = cauta elementul cu id-ul dat
  const elem = document.getElementById("anim");
  // clearInterval(id) = opreste un setInterval
  clearInterval(id);
  let poz = 0;
  // setInterval(functie, ms) = ruleaza functia repetat, la fiecare ms milisecunde
  id = setInterval(pas, 10);
  // pas = numele functiei/metodei definite aici; in paranteze sunt parametrii
  function pas() {
    // if = executa blocul doar daca conditia este adevarata
    if (poz >= 250) {
      clearInterval(id); // oprire la final
    // else = blocul executat cand conditia din if este falsa
    } else {
      // += (si -=, *=, /=) = operatie urmata de atribuire (x += 2 inseamna x = x + 2)
      poz += 2;
      // .style = stilurile CSS inline ale elementului
      // .top = pozitia fata de sus
      elem.style.top = poz + "px";
      // .left = pozitia fata de stanga
      elem.style.left = poz + "px";
    }
  }
}
