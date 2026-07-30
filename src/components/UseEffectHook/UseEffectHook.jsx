import {useEffect, useState} from "react";
import styles from "./UseEffectHook.module.css"

function UseEffectHook(){

const [contar, setContar] = UseState(0);

const titulo = 'Clicou';

console.log('Sempre ocorre, mas antes do useEffect.')

useEffect(() =>{
    console.log('Ocorre quando renderizar.')
});

useEffect(() =>{
    console.log('Ocorre quando renderizar primeira vez.')
},[]);

useEffect(() =>{
    console.log('Ocorre quando renderizar o Contar')
},[contar]);

useEffect(() =>{
    document.title = titulo + contar
}, [contar]);

}

return <button
            className={styles.contadorButton}
            onClick={() => setContar(contar + 1)}>

        {contar}

        </button>

export default UseEffectHook