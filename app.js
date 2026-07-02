let nomes = ["Cantinho Do Vale","Minions"];

function buscar(){
  let nomeBusca =document.querySelector("#input").value;
  for (let i = 0; i < nomes.length; i++){
    if (nomeBusca == nomes [i]){
    console.log(nomeBusca + " Encontrado!");
      }
     }
}