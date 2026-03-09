import {useState} from 'react'

const ListRender = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'João'},
    { id: 2, name: 'Maria'},
    { id: 3, name: 'José'}
  ]);

  const deleteRandom = () => {
    const randomNumber = Math.floor(Math.random() * 3);

    setUsers((prevUsers) => {
      return prevUsers.filter((user) => user.id !== randomNumber);
    });
  }//fim da função deleteRandom


  return (
    <div>
        <ul>
            
        {users.map((user, i) => (
            <li key={i}>o nome do usuário é {user.name}</li>
        ))}

        </ul>

        <button onClick={deleteRandom}>Delete random user</button>
    </div>
  )//Fim do return
}//fim do ListRender

export default ListRender