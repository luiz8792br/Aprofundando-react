import { useState } from "react"

const conditionalRender = () => {
    const [x] = useState(false);

    const [name, setName] = useState("Matheus");

  return (
    <div>
        {x ? "x é verdadeiro" : "x é falso"}
    
        <p>
            {name === "João" ? (
            <div>
                <p>O nome é João</p>
            </div>
            ): (
            <div>
                <p>O nome não é João.</p>
            </div>)
            }
            
            </p>
    
    <button onClick={() => setName("João")}>Clique aqui caso não tenha encontrado o nome</button>
    </div>
    
  )
}//Fim do componente conditionalRender

export default conditionalRender