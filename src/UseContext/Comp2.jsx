import React, { createContext, useContext, useState } from 'react';

function Comp2() {

    return (
        <div>
        <Grandparent/>
        </div>
    );
}
const ToyContext = createContext()
const ThemeContext = createContext()

function Grandpaent(){
    const[toy, setToy] = useState('Robot')
    const[theme, setTheme] = useState('light')
    return(
        <ThemeContext.Provider value={theme, setTheme}>
            <ToyContext.Provider value={toy, setToy}>
            <Parent/>
            <Child/>
        </ToyContext.Provider>
        </ThemeContext.Provider>
    )
}

function Child(){
    const toy = useContext(ToyContext)
    const theme = useContext(ThemeContext)
    return(
        <div style={{
            backgroundColor: theme.theme=='dark'? 'black' : 'white'
        }}>
        <p>Менм ойншыгым: (toy.toy)</p>
        <button onClick={()=> toy.setToy('ball')}>Озгерту</button>
        <button onClick={()=> theme.setTheme=='dark' ? 'black' : 'white'}></button>
    )
}

function Parent(){
    const toy = useContext(ToyContext)
    return(
        <div>
            <p>Сенын ойыншыгын: {toy.toy}</p>
        </div>
    )
}


export default Comp2