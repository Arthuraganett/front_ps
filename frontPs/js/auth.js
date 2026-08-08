// ================================
// AUTH.JS
// ================================

class Auth{

    static cadastrar(nome,email,senha){

        const usuario={

            nome:nome,

            email:email,

            senha:senha

        };

        localStorage.setItem("usuario",JSON.stringify(usuario));

        return true;

    }

    static login(email,senha){

        const usuario=JSON.parse(localStorage.getItem("usuario"));

        if(!usuario){

            return false;

        }

        if(usuario.email===email && usuario.senha===senha){

            localStorage.setItem("logado","true");

            return true;

        }

        return false;

    }

    static logout(){

        localStorage.removeItem("logado");

    }

    static estaLogado(){

        return localStorage.getItem("logado")==="true";

    }

}