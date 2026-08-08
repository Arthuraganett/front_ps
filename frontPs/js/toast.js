class Toast{

    static show(msg,cor="#16c65b"){

        const toast=document.createElement("div");

        toast.className="toast";

        toast.innerHTML=msg;

        toast.style.background=cor;

        document.body.appendChild(toast);

        setTimeout(()=>{

            toast.classList.add("show");

        },50);

        setTimeout(()=>{

            toast.classList.remove("show");

            setTimeout(()=>{

                toast.remove();

            },400);

        },3000);

    }

}