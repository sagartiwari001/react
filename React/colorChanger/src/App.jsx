import { useState } from 'react'
import './App.css'

function App() {
  const [Color ,setColor] = useState("black")

  return (
  
      <div className='w-full h-screen duration-200'
      style={{ backgroundColor: Color }}>
        <h1 className='text-amber-500 font-bold text-9xl flex flex-wrap text-center flex justify-center items-center  h-screen'>Vite + React</h1>
        <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
          <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
            <button className='outline-none px-4 cursor-pointer px-4 py-1 rounded-full'style={{backgroundColor :"red"}} onClick={() => setColor("red")}>Red</button>
            <button className='outline-none px-4 cursor-pointer px-4 py-1 rounded-full'style={{backgroundColor :"yellow"}} onClick={() => setColor("yellow")}>Yellow</button>
            <button className='outline-none px-4 cursor-pointer px-4 py-1 rounded-full'style={{backgroundColor :"green"}} onClick={() => setColor("green")}>Green</button>
            <button className='outline-none px-4 cursor-pointer px-4 py-1 rounded-full'style={{backgroundColor :"pink"}} onClick={() => setColor("pink")}>Pink</button>
            <button className='outline-none px-4 cursor-pointer px-4 py-1 rounded-fulL'style={{backgroundColor :"black"}} onClick={() => setColor("black")}>Black</button>
            <button className='outline-none px-4 cursor-pointer px-4 py-1 rounded-full'style={{backgroundColor :"orange"}} onClick={() => setColor("orange")}>Orange</button>
            <button className='outline-none px-4 cursor-pointer px-4 py-1 rounded-full'style={{backgroundColor :"blue"}} onClick={() => setColor("blue")}>Blue</button>
            <button className='outline-none px-4 cursor-pointer px-4 py-1 rounded-full'style={{backgroundColor :"purple"}} onClick={() => setColor("purple")}>Purple</button>
            <button className='outline-none px-4 cursor-pointer px-4 py-1 rounded-full'style={{backgroundColor :"skyblue"}} onClick={() => setColor("skyblue")}>skyblue</button>
          </div>
        </div>
      </div>
  )
}

export default App
