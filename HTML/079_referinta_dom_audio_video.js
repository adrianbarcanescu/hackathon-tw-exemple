// 079 - Referinta DOM audio si video: Obiectele audio/video au metode (play, pause, load), proprietati (currentTime, duration, volume, muted, playbackRate, paused) si evenimente (play, pause, timeupdate, ended).

// const = declara o constanta (nu poate fi reatribuita)
// document = obiectul care reprezinta pagina HTML (DOM)
// .getElementById(id) = cauta elementul cu id-ul dat
const v = document.getElementById("v");
// timeupdate se declanseaza periodic in timpul redarii
// .addEventListener(tip, functie) = ataseaza o functie care asculta evenimentul
// => = functie sageata (arrow function): (parametri) => corpul functiei
v.addEventListener("timeupdate", () => {
  // .textContent = textul din interiorul elementului
  document.getElementById("info").textContent =
    // `...${}` = sablon literal (template literal): text in care se insereaza valori cu ${...}
    // .currentTime = pozitia curenta, in secunde
    // .toFixed(n) = numarul ca text, cu n zecimale
    // .duration = durata totala, in secunde
    // .playbackRate = viteza de redare
    `Timp: ${v.currentTime.toFixed(1)} / ${v.duration.toFixed(1)} s · viteză ${v.playbackRate}x · ` +
    // .paused = true daca redarea este oprita
    // .muted = sunet oprit
    // conditie ? a : b = operatorul ternar: a daca conditia este adevarata, altfel b
    `${v.paused ? "pe pauză" : "rulează"} · ${v.muted ? "fără sunet" : "cu sunet"}`;
});
// alert(text) = afiseaza o fereastra de alerta
v.addEventListener("ended", () => alert("Clipul s-a terminat"));
