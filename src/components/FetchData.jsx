import axios from "axios"
import { useEffect, useState } from "react"


const FetchData = () => {
    const [users,setUsers] = useState([])
    const [error,setError] =useState(null)

    useEffect(()=>{
        const dataFetch=async()=>{
           try{
            // const response = await fetch("https://fakestoreapi.com/users")
            // const result= await response.json()
            // console.log(result)
            // setUsers(result)
            const response = await axios.get("https://fakestoreapi.com/users")
            console.log(response.data);
            setUsers(response.data)
            
           }
           catch(err){
            setError(err.message)
           }
        }
        dataFetch()
    },[])
    if(error) return (<p>{error}</p>)

  return (
    <div>
       <ul>
        {users.map((user)=>(<li key={user.id}>{user.address.city}  email:{user.email} phone:{user.phone}</li>))}
       </ul>
    </div>
  )
}

export default FetchData
