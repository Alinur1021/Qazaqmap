import axios from 'axios';
import { useState } from 'react';

function Axios() {
  const[res, setRes] = useState('')
  const[name, setName] = useState ('')
  axios.post('https:6857cd1021f5d3463e563ae9.mockapi.io/api/v1/users',{
    name: name,
    email: '',
    username: '',
    phone: '',
    password: '',
    confirm_password: ''
  })
  .then(response=> setRes("Сураныс жберылды" +response.data.id))
   return(
    <div>
    <input type='text' onChange={(e)=> setName(e.target.value)}/>
    

    </div>
  )

}

export default Axios