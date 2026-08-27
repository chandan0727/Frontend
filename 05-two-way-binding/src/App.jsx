import React from 'react'
import {useState} from 'react'

const App = () => {
    const [title, setvalue] = useState('');

    function saveForm(e){
    e.preventDefault();
    console.log('Form submitted')
  }

    return (
        <div>
          <form>
            <input placeholder='Enter your name'
                   value={title}
            onChange={(e)=>{
                setvalue(e.target.value)
            }}/>
            <button>Submit</button>
          </form>
        </div>
    )
}
export default App
