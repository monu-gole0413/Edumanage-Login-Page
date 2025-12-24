import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Edupage from './component/Edupage'
import Student from './component/Student'
import { createContext } from 'react'


export const Cont = createContext()

function App() {
  const [m, setm] = useState(true)
  const [s, sets] = useState(false)

  return (
    <>

    <Cont.Provider value={{s,sets,m,setm}}>
      <Edupage/>
     {/* <Student/> */}
     </Cont.Provider>
     
    </>
  )
}

export default App
