import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

function App() {
  const [count, setCount] = useState(0)

  const cardscontent = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1665436035665-d7dad9086ee2?q=80&w=2718&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text:'1 Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus quas, commodi asperiores odit nulla fugiat.',
      tag:'Satisfied'
    },
    {
      id: 2,
      img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text:'2 Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus quas, commodi asperiores odit nulla fugiat.',
      tag:'Underserved'
    },
    {
      id: 3,
      img: "https://plus.unsplash.com/premium_photo-1670884442927-e647436e12ff?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text:'3 Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus quas, commodi asperiores odit nulla fugiat.',
      tag:'Underbanked'
    }
  ]

  return (
    <>
      <Section1 cardscontent={cardscontent}/> 
      <Section2 /> 
    </>
  )
}

export default App
