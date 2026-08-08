// ================================
// SAFEBUY
// app.js
// ================================

// Barra de porcentagem animada

const percent = document.getElementById("percent");

let valor = 0;

const intervalo = setInterval(()=>{

    valor++;

    percent.innerHTML = valor + "%";

    if(valor >= 92){

        clearInterval(intervalo);

    }

},20);


// Efeito ao clicar em analisar

const analisar = document.getElementById("analisar");

analisar.addEventListener("click",()=>{

    const input = document.querySelector(".searchBox input");

    if(input.value.trim() === ""){

        Toast.show("Cole o link do produto","#ff5757");

        return;

    }

    loading();

    Storage.salvarAnalise({

        data:new Date().toLocaleString(),
        
        produto:document.getElementById("productLink").value,
        
        nota:92,
        
        status:"Seguro"
        
        });
        
        Toast.show("Análise concluída!");

});


// Loading

function loading(){

    analisar.disabled = true;

    analisar.innerHTML =

    '<i class="fa-solid fa-spinner fa-spin"></i> Analisando...';

    setTimeout(()=>{

        analisar.innerHTML =

        '<i class="fa-solid fa-check"></i> Produto Analisado';

        analisar.style.background="#16c65b";

        preencherBarras();

    },3000);

}



// Barras

function preencherBarras(){

    document.querySelectorAll(".fill").forEach(bar=>{

        let tamanho = bar.style.width;

        bar.style.width="0";

        setTimeout(()=>{

            bar.style.width=tamanho;

        },100);

    });

}


const userArea=document.getElementById("userArea");

window.onload=()=>{

if(localStorage.getItem("logado")=="true"){

const usuario=JSON.parse(localStorage.getItem("usuario"));

userArea.innerHTML=`

<div class="perfil">

<i class="fa-solid fa-circle-user"></i>

<span>${usuario.nome}</span>

<button onclick="logout()">Sair</button>

</div>

`;

}

}

function logout(){

localStorage.removeItem("logado");

location.reload();

}