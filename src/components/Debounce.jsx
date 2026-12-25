import { useEffect, useState } from "react"

const Debounce = () => {
    const [text,setText] = useState("")
    const[debounce,setDebounce]=useState("")
    useEffect(()=>{
       const timer=setTimeout(()=>{
        setDebounce(text)
       },500)
        return()=>clearTimeout(timer)
    },[text])
  return (
    <div>
        <input type="text" value={text} onChange={(e)=>setText(e.target.value)} />
        <p>{debounce}</p>
    </div>
  )
}

export default Debounce
