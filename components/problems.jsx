const Problems = ({nome, idade, profissao, disponivel}) => {

  return (
    <div id="candidatos">
        <p>Nome: {nome}</p>
        <p>Idade: {idade}</p>
        <p>Profissão: {profissao}</p>

         <div>
            {disponivel === true ? (
                <p>Disponivel para trabalho</p>
            ): (
                <p>Trabalhando atualmente</p>
            )
            }
            
            </div>
    </div>
  )
}

export default Problems