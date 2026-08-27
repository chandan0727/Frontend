import React from 'react'
import axios from 'axios'
import {useState,useEffect} from 'react'

const App = () => {

    const [userData, setUserData] = useState([]);
    const [index, setIndex] = useState(1);

    const  getData = async ()=>{
        const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`);
        setUserData(response.data);
        console.log(response.data)
        console.log(index)
    }

    useEffect(function(){
        getData()
    }, [index]);
    

    let printUserData = <h2 className='text-gray-400 text-xl absolute top-1/2 left-1/2 -translate-x-1/2 -tanslate-y-1/2'>loading...</h2>;
    if(userData.length>0){
        printUserData = userData.map(function (ele,idx){
            return <div key={idx}>
                <a href={ele.url}>
                    <div className='h-40 w-44 bg-white overflow-hidden rounded-xl'>
                        <img className='h-[90%] w-full object-cover' src={ele.download_url} alt=''/>
                    </div>
                    <h2 className='font-bold text-lg'>{ele.author}</h2>
                </a>
            </div>
        })
    }


    return (
        <div className='bg-black h-screen text-white'>
            <div className='flex flex-wrap h-[80%] gap-4 p-2'>
                {printUserData}
            </div>
            <div className='flex justify-center gap-6 p-6 items-center'>
                <button className='bg-amber-400 text-sm cursor-pointer text-black rounded px-4 py-2 active:scale-95 font-semibold'
                onClick={()=>{
                    setIndex((index) => Math.max(0, index - 1));
                    setUserData([]);
                }}>Previous</button>
                <h4>Page {index}</h4>
                <button className='bg-amber-400 text-sm cursor-pointer text-black rounded px-4 py-2 active:scale-95 font-semibold'
                onClick={()=>{
                    setUserData([]);
                    setIndex((index) => index + 1);
                }}>Next</button>
            </div>
        </div>
    )
}
export default App
