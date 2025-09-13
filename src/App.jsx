import { useState, useCallback, useEffect, useRef } from "react"


function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("")

  const passwordRef = useRef(null)

  const PasswordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) {
      str += "0123456789"
    }

    if (charAllowed) {
      str += "~!@#$%^&*()_"
    }

    for (let i = 1; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char)
      

    }

    setPassword(pass)


  }, [length, numberAllowed, charAllowed, setPassword])

  const copyToClipboard =useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  
  useEffect(()=>{PasswordGenerator()},[length,numberAllowed,charAllowed,PasswordGenerator])
  return (
    <>

      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8  text-orange-500 bg-gray-700  ">
        <div
          className=" text-white mb-2  text-center font-bold" >
          Password Generator
        </div>
        <div className="flex shadow-md overflow-hidden mb-4 rounded-lg">
          <input
            value={password}
            className="outline-none w-full px-1 py-2  bg-white  "
            placeholder="password"
            readOnly
            ref={passwordRef}
            type="text" />
            <button 
            onClick={copyToClipboard}
            className="bg-blue-400 text-white p-2"
            >copy</button>
            

            </div>
            <div className="flex text-sm gap-x-2">
              <div
              className="flex items-center gap-x-2 mb-4 mr-1"
              >
                <input
                min={8}
                max={50}
                value={length}              
                className="cursor-pointer text-blue-600"
                 type="range" 
                 onChange={(e)=>{setLength(e.target.value)}}
                 />
                 <label>Length: {length}</label>
                 
              </div>
              <div className="flex items-center gap-x-1 mb-4">
                  <input 
                  defaultChecked={numberAllowed}
                  id="numberInput"
                  onChange={()=>{
                    setNumberAllowed((prev)=> !prev)
                  }}
                  type="checkbox" />                 <label htmlFor="numberInput">Numbers</label>
              </div>
              <div className="flex items-center gap-x-1 mb-4">
                  <input 
                  defaultChecked={charAllowed}
                  id="characterInput"
                  onChange={()=>{
                    setCharAllowed((prev)=> !prev)
                  }}
                  type="checkbox" />
                 <label htmlFor="characterInput">Characters</label>
                 
              </div>



        </div>
      </div>
    </>
  )
}

export default App
