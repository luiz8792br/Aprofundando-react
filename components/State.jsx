import { useState } from "react";

const State = () => {
let someData = 0;

const [state, setState] = useState(someData);

if(state <= -1){
  alert("Não é possivel diminuir além do número 0.")
  window.location.href()
}



  return (

    <div> 
       
    <button onClick={() => setState(state - 1)}>Diminuir valor</button>
    <button>State: {state}</button>
    <button onClick={() => setState(state + 1)}>Aumentar valor</button>  

    
    
    </div>

  )//Fim do JSX
} //Fim do componente State

export default State