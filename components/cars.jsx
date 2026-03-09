const Cars = ({marca, modelo ,ano, valor, km}) => {
  return (
    <div>
         A marca do carro é {marca} <br />
         O seu modelo é {modelo} <br />
         o seu ano de lançamento é {ano}, e tem o valor de <span id="span">{valor}R$.</span>
    

    <div>
        {km === true ? (
            <p id="span">Carro 0 KM!</p>
        ) : <p>Carro semiNovo</p>
        }
    </div>
            <br />
    </div>
  )
}

export default Cars