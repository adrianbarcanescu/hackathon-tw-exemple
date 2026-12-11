function genereazaLimbaje() {

  const limbaje = proiecte.filter(p => p.language !== null)
  const limbajeunice = []
  for(let i=0; i<limbaje.length;i++) {
    if(!limbajeunice.includes(limbaje[i].language)) {
      limbajeunice.push(limbaje[i].language);
    }
  }
//   console.log(limbajeunice);

const selectLimbaje = document.getElementById("limbaj");
limbajeunice.forEach(limbaj => {
    const option =  document.createElement("option")
    option.value = limbaj;
    option.textContent = limbaj;
    selectLimbaje.append(option);  
});
}

document.getElementById("cautare").addEventListener("input", afiseazaProiecte);
document.getElementById("limbaj").addEventListener("change", afiseazaProiecte);
document.getElementById("sortare").addEventListener("change", afiseazaProiecte);