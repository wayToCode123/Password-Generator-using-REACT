import { useCallback, useEffect, useRef, useState } from "react"

const App = () => {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(8)
  const [allowedNumber, setAllowedNumber] = useState(false)
  const [allowedCharacters, setAllowedCharacters] = useState(false)
  
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (allowedNumber) {
      str += "0123456789"
    }

    if (allowedCharacters) {
      str += '!@#$%^&*()_+-=`~,./|;:{}[]'
    }

    for (let i = 1; i < length; i++) {
      let index = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(index)
    }

    setPassword(pass)

  }, [length, allowedNumber, allowedCharacters, setPassword])

  
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])
  
  useEffect(() => {
    passwordGenerator()
  }, [length, allowedNumber, allowedCharacters, passwordGenerator])
  

  return (
    <div className="min-h-lvh bg-black p-0.5">
      <div className="bg-slate-800 my-3 w-[80%] max-w-2xl mx-auto rounded-md px-4 py-4">

        <h1 className="text-center mb-3 text-xl text-white font-bold">Password Generator</h1>

        <div className="flex">
          <input type="text" placeholder="Password" value={password} readOnly ref={passwordRef} className="bg-white w-full placeholder:text-slate-400 text-orange-500 text-3xl rounded-l-xl px-4 py-2" />
          <button onClick={copyPasswordToClipboard} className="text-white px-4 bg-blue-800 rounded-r-xl">Copy</button>
        </div>

        <div className="flex items-center mt-1">
          <input type="range" name="range" id="range" value={length} onChange={e => setLength(Number(e.target.value))} min={0} max={30} />
          <label htmlFor="range" className="text-[20px] text-orange-500 ">Length({length})</label>
          <input type="checkbox" name="checkbox1" id="checkbox1" className="cursor-pointer" defaultChecked={allowedNumber} onChange={() => setAllowedNumber(prev => !prev)} />
          <label htmlFor="checkbox1" className="text-[20px] text-orange-500 cursor-pointer">Numbers</label>
          <input type="checkbox" name="checkbox2" id="checkbox2" className="cursor-pointer" onChange={() => setAllowedCharacters(prev => !prev)} />
          <label htmlFor="checkbox2" className="text-[20px] text-orange-500 cursor-pointer">Characters</label>
        </div>

      </div>
    </div>
  )
}

export default App