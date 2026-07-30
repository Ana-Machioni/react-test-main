import {useState, useEffect } from "react";
import styles from "./Tema.module.css";


function Tema(){

    // contador 
    const [contador, setContador] = useState(0);

    // texto digitado pelo usuario
    const [nome, setNome] = useState("");

    // controle de tema
    const [temaEscuro, setTemaEscuro] = useState(false);



    const [automatico, setAutomotivo] = useState(false);

    // executa apénas uma vez, ao carregar o componente
    useEffect(() => {
        
       let relogio;

       if(automatico) {

        relogio = setInterval(() => {
            setContador((valorAtual) => valorAtual + 1);
        }, 1000);

       }


       return () => clearInterval(relogio);
    }, [automatico]);


    // executa sempre que o contador mudar
    useEffect(() => {
    }, [contador]);

    // executa sempre que o tema mudar
    useEffect(() => {
    }, [temaEscuro]);

    // funçao para aumentar contador
    function alternarContador = () =>  {
        setAutomatico(!automatico);
    }

    // funçao para diminuir contador
    function diminuirContador() {

    }

    // funçao para alternar o tema
    function alternarTema() {

    }

    return (
        <main>

            <button>
                className={styles.botaoTema}
            
            

            </button>

        </main>
    );

}

export default Tema 