import { X } from 'lucide-react';
import React, { use, useState } from 'react'

const App = () => {

  const [title,setTitle] = useState('');
  const [details,setDetails] = useState('');
  const [task,setTask] = useState([]);


  const submitHandler = (e)=>{
    e.preventDefault();
    const copytask = [...task];
    copytask.push({title,details})

    setTask(copytask)


    setTitle('');
    setDetails('');
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  }


  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} 
      className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>
      <h1 className='text-3xl font-bold'>Add Notes</h1>


      <input 
      className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
      type="text" 
      placeholder="Enter Notes Heading"
      value={title}
      onChange={(e)=>{
        setTitle(e.target.value);
      }}
      />

      <textarea 
      className='px-5 w-full font-medium h-32 py-2  border-2 outline-none rounded'
      type="text"
      placeholder='write details'
      value={details}
      onChange={(e)=>{
        setDetails(e.target.value);
      }}
      />
      <button 
      className='bg-white active:bg-gray-300 scale-95 w-full  h-10 outline-none text-black px-5 py-2  rounded'
      > Add Note </button>
      </form>

      <div className='lg:border-l-2 lg:w-1/2 p-10'>
        <h1 className='text-3xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
          {task.map(function(elem,idx){ 
            return <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black py-8 px-4 pb-4 bg-[url('https://tse2.mm.bing.net/th/id/OIP.0mOXMl6L-c6-bnDOitsnhAHaFj?pid=Api&P=0&h=220')]">
              <div>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-4 leading-tight font-medium text-gray-500'>{elem.details}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold  text-white '>
                Delete
              </button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
