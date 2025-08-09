// import {use, useEffect, useState } from "react"

// function UseEffect(){
//     const[num, setNum] = useState(7)
//     alert('Aйнымалы маны озгерды' + num)
// }, [num])
// return(
//     <div>
//         <button onClick={()}=> setNum(num+1)
//         ></button>
//     </div>
// )
// }

import { useEffect, useState } from "react"

function useEffect(){
    const[num, setNum] = useState(7)
    const[plus, setPLus] = useState(false)
    useEffect(()=> {
        if (plus) {
          alert  
        }

      
    }, [num])
    return(
        <div>
            <button onClick={plus}></button>
            <p>{num}</p>
        </div>
    )

    
}
export default useEffect