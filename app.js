function buscar(){
let exercicio = (document.getElementById("exercicio").value.trim());
console.log("exercício pesquisado:" , exercicio);

    if (!exercicio){

        exibirMensagem ('Digite o nome de algum exercício para realizar a pesquisa!');
        return; 
    }

buscarexercicio(exercicio);
}

async function buscarexercicio(exercicio) {
    let resposta = await fetch (`https://oss.exercisedb.dev/api/v1/exercises/search?search=${encodeURIComponent(exercicio)}`);
    let dados = await resposta.json();
    console.log("dados:" , dados);
    
    exibirListaDeExercicios(dados.data);
}

function exibirListaDeExercicios (dados){

    let lista = (document.getElementById("listaDeExercicios"));
    lista.innerHTML = "";

    dados.forEach(exercicio => {

        let item = document.createElement ("li")

        item.innerHTML = exercicio.name;
        lista.appendChild(item);
        
    });


}



function exibirMensagem(texto){
    let campo = document.querySelector('#resultado');
    campo.innerHTML = texto;
}