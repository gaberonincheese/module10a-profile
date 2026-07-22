import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Profile from './Profile'

function App() {

  const novels = ["Eileen (2015)", "My Year of Rest and Relaxation (2018)",
      "Death in Her Hands (2020)", "Lapvona (2022)"];

  return (
    <>
      <Profile 
      name = "Ottessa Moshfegh" 
      occupation = "American author, novelist and screenwriter" 
      funFact = "Ottessa runs and maintains a writing advice column where she frequently answers questions users send in."
      novels = {novels}
      profileImage = "https://substackcdn.com/image/fetch/$s_!ppYf!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fff0d8298-7723-4f43-8f3e-3cd5c1566a05_700x555.jpeg" 
      />
      
      
    </>
  )
}

export default App
