// import React, { createContext, useContext } from 'react';

// function Comp2() {

//     return (
//         <div>
//         <Grandparent/>
//         </div>
//     );
// }
// const ToyContext = createContext()

// function Grandpaent(){
//     const toy = 'Робот'
//     return(
//         <ToyContext.Provider value={toy}>
//             <Parent/>
//             <Child/>
//         </ToyContext.Provider>
//     )
// }

// function Child(){
//     const toy = useContext(ToyContext)


//     return(
//         <p>Менм ойншыгым: (toy.toy)</p>
//         <button onClick={()=> toy.setToy('ball')}>Озгерту</button>
//     )
// }

// function Parent(){
//     const toy = useContext(ToyContext)
//     return(
//         <div>
//             <p>Сенын ойыншыгын: {toy.toy}</p>
//         </div>
//     )
// }


// export default Comp2