import './App.css'
import Problems from '../components/problems'
import Cars from '../components/cars.jsx'

    const candidatos = [
  { id: 1, nome: "Carlos", idade: 28, profissao: "Desenvolvedor", disponivel: true },
  { id: 2, nome: "Ana", idade: 32, profissao: "Designer", disponivel: false },
  { id: 3, nome: "Marcos", idade: 25, profissao: "DevOps", disponivel: true }
]

const cars = [
  { id: 1, marca: "Volkswagen", modelo:"T-Cross", ano: 2025, valor: "100.000", newCar: true},
  { id: 2, marca: "Chevrolet", modelo:"Prisma", ano: 2023, valor: "70.000", newCar: false},
  { id: 3, marca: "Renault", modelo:"Sandero", ano: 2017, valor: "30.000", newCar: false},
  { id: 4, marca: "Fiat", modelo:"Toro", ano: 2026, valor: "230.000", newCar: true},
]

function App() {

  return (
    <div>
      <h1>Curso React!</h1>

    <br /><br /><br />

{cars.map((car) => (
  <Cars 
  key={car.id}
  marca={car.marca}
  modelo={car.modelo}
  ano={car.ano}
  valor={car.valor}
  km={car.newCar}
  />
))}


    </div>
  )
}

export default App