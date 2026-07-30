import {useEffect, useState} from "react";
import styles from "./UseEffectHook.module.css"

function UseEffectHook(){

const [contar, setContar] = UseState(0);

const titulo = 'Clicou';

console.log('Sempre ocorre, mas antes do useEffect.')

useEffect(() =>{
    console.log('Ocorre quando renderizar.')
});



}

return <button
            className={styles.contadorButton}
            onClick={() => setContar(contar + 1)}>

        {contar}

        </button>

export default UseEffectHook