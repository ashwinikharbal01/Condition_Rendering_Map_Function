import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Demo from './Component/Demo'
import Demo2 from './Component/Demo2'
import Login from './Component/Login'
import Loginsuccess from './Component/Loginsuccess'
import Mapfunction from './Component2/Mapfunction_num'
import Mapfunction_num from './Component2/Mapfunction_num'
import Map_Alpha from './Component2/Map_Alpha'
import Map_object from './Component2/Map_object'

function App() {
  
  let isloggedin = true;

  return (
    <>
    
    

    {/* <Demo/>
    <Demo2/>

    
    {isloggedin? <Loginsuccess/> : <Login/>}
    <hr />

    <Mapfunction_num/>
    <Map_Alpha/> */}

    <Map_object/>

    </>
  )
}

export default App
