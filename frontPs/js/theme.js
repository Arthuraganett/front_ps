

const body = document.body;
const themeBtn = document.getElementById("themeBtn");
const icon = themeBtn.querySelector("i");

function aplicarTema(tema){

    body.classList.remove("dark","light");
    body.classList.add(tema);

    localStorage.setItem("theme",tema);

    if(tema==="dark"){
        icon.className="fa-solid fa-moon";
    }else{
        icon.className="fa-solid fa-sun";
    }

}

const temaSalvo=localStorage.getItem("theme") || "dark";

aplicarTema(temaSalvo);

themeBtn.addEventListener("click",()=>{

    if(body.classList.contains("dark")){
        aplicarTema("light");
    }else{
        aplicarTema("dark");
    }

});