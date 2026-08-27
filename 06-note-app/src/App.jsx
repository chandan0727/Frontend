import React from 'react'
import {useState} from 'react'
import 'remixicon/fonts/remixicon.css';

const App = () => {

    localStorage.setItem('name','Chandan Kumar');
    const name = localStorage.getItem('name');
    console.log(name);
    localStorage.clear();

    const [title, setTitle] = useState('');
    const [detail, setDetail] = useState('');

    const [task, setTask] = useState([]);

    const  submitHandler = (e)=>{
    e.preventDefault();

    setTitle('');
    setDetail('');

    const copyTask = [...task];
    copyTask.push({title,detail});
    setTask(copyTask);

    console.log(copyTask);
    console.log('Form submitted')
  }

  const deleteNote = (idx)=>{
        const copyTask = [...task];
        copyTask.splice(idx,1);
        setTask(copyTask);

  }
    return (
        <div className='h-screen bg-black text-white lg:flex '>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }}
            className='flex gap-4 lg:w-1/2 items-start flex-col p-10'>
            <h1 className='text-3xl font-bold'>Add Notes</h1>

            <input
                type='text'
                placeholder='Notes heading'
                className='px-5 w-full py-2 border-2 rounded outline-none font-medium'
                value={title}
                onChange={(e)=>{
                    setTitle(e.target.value)
                }}
            />
            <textarea type='text'
                   placeholder='Write details'
                   className='px-5 py-2 h-32 w-full flex-row border-2 rounded outline-none font-medium items-start'
                      value={detail}
                      onChange={(e)=>{
                          setDetail(e.target.value)
                      }}

            />
            <button
                className='bg-white text-black px-5 py-2 rounded outline-none font-medium cursor-pointer active:scale-95'
            >Add Note</button>
          {/*<img className='h-62 rotate-y-180' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuRlTkBZnZgmmxoops19CCrY63V7j69TTsmbfvMuvXLg&s=10' alt=''/>*/}
        </form>
          <div className=' lg:border-l-2 p-10'>
            <h1 className='text-xl font-bold'>Your Notes</h1>
            <div id='right' className='flex flex-wrap items-start justify-start gap-5 mt-5 h-full overflow-auto'>
                {task.map(function (ele,idx){
                    return <div key={idx} className="relative h-52 w-40 rounded-xl text-black p-4 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSprLtbfR7pNrP2llW86CO0bQzI8hcYame5ipuIVdOp_Q&s=10')] bg-cover" >
                        <h2 onClick={()=>{
                            deleteNote(idx);
                        }} className='absolute top-1 right-0 text-xl cursor-pointer active:scale-95 font-bold'>
                            <i className="ri-close-circle-fill"></i>
                        </h2>
                        <h3 className='leading-tight text-xl font-bold'>{ele.title}</h3>
                        <p className='mt-2 leading-tight font-medium text-gray-500'>{ele.detail}</p>
                    </div>
                })}

            </div>
          </div>
        </div>
    )
}
export default App
