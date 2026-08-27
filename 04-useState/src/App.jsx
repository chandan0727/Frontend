import React from 'react'
import {useState} from 'react'

const App = () => {

    const [num, setNum] = useState (0);
    function increase(){
        setNum(num+1);
    }
    function decrease(){
        setNum(num-1);
    }
    return (
        <div>
            <h2>On button click value change of num : {num}</h2>
            <button id='bt1' onClick={increase}>Plus</button>
            <button onClick={decrease}>Minus</button>
        </div>
    )
}
export default App
