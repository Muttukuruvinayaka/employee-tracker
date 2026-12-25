import { useEffect, useState } from "react"


const Debounce = () => {
    const [text,setText]= useState("")
    const [debounced,setDebounced]=useState("")
    useEffect(()=>{
        const timer=setTimeout(()=>{
            setDebounced(text)
        },5000)
        return () => clearTimeout(timer)
    },[text])
  return (
    <div>
      <input type="text" value={text} onChange={(e)=>setText(e.target.value)} />
      {debounced}
    </div>
  )
}

export default Debounce
