

class Storage {

    static salvarAnalise(analise){

        let historico = JSON.parse(localStorage.getItem("historico")) || [];

        historico.unshift(analise);

        if(historico.length > 20){
            historico.pop();
        }

        localStorage.setItem(
            "historico",
            JSON.stringify(historico)
        );

    }

    static obterHistorico(){

        return JSON.parse(
            localStorage.getItem("historico")
        ) || [];

    }

}