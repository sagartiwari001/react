import { useState , useEffect , useRef  , useCallback} from 'react'
import './App.css'
function App() {
  const [length ,setlength] = useState(8)
  const  [NumAllow, setNumAllow] = useState(false)
  const [CharAllow, setCharAllow] = useState(false)
  const [Password ,setPassword] = useState("")
  
  const passwordRef = useRef(null)
  const generatePassword  = useCallback(()=>{
    let pass =""
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(NumAllow) str += "0123456789"
    if(CharAllow) str += "!@#$%^&*()_+[]{}|"

    for(let i = 1; i <= length; i++){
      let char =Math.floor(Math.random() * str.length+1)
      pass +=str.charAt(char)
      
    }
    setPassword(pass)
  },[length, NumAllow, CharAllow ,setPassword])
  useEffect(() => {
    generatePassword()
  }, [length ,CharAllow ,NumAllow ,generatePassword]);

  const copyPasswordToClipboard = useCallback(() =>{
    passwordRef.current.select()
    passwordRef.current?setSelectionRange(0, 99999):null
    window.navigator.clipboard.writeText(Password)
  },[Password])
  return (
    <>
    <div className="w-full max-w-md mx-auto mt-20 shadow-lg rounded-lg p-6 bg-gray-800 text-orange-500">
  <h1 className="text-white text-2xl font-bold text-center mb-6">
    PASSWORD GENERATOR
  </h1>

  <div className="flex items-center shadow-inner rounded-lg overflow-hidden border border-gray-600">
    <input
      type="text"
      value={Password}
      readOnly
      className="outline-none w-full py-3 px-4 bg-gray-900 text-white text-lg"
      placeholder="Generated password"
      ref={passwordRef}

    />
    <button
      onClick={copyPasswordToClipboard}
      className="bg-orange-500 hover:bg-orange-300 text-white font-semibold px-5 py-3 cursor-pointer"
    >
      Copy
    </button>
  </div>
  <div className='flex text-sm gap-x-2'>
    <div className='flex items-center gap-x-1'>
      <input type="range" 
      min={6}
      max={100}
      value={length}
      className='cursor-pointer'
      onChange={(e) => {setlength(e.target.value)}}/>
      <label >Length : {length}</label>
    </div>
    <div className='flex items-center gap-x-1'>
      <input type="checkbox"
      defaultChecked={NumAllow}
      id='numberInput'
      onChange={() =>setNumAllow((prev) => !prev)}
      />
      <label className='cursor-pointer' htmlFor="numberInput">Number</label>
    </div>
    <div className='flex items-center gap-x-1'>
      <input type="checkbox"
      defaultChecked={CharAllow}
      id='charInput'
      onChange={() =>setCharAllow((prev) => !prev)}
      />
      <label className='cursor-pointer' htmlFor="charInput">Character</label>
    </div>
  </div>
</div>

    </>
  )
}

export default App


// 5;11