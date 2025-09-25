import './App.css'
import React from 'react'
import { Link } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import Routing from './routing'


function App() {
  const [isSidebarVisible, setSidebarVisible] = useState(false)
  const sidebarRef = useRef(null)
  useEffect(() => {
    function handleClickOutside(e) {
      if (sidebarRef.current && !e.target.classList.contains('sidebar') && !e.target.classList.contains('sidebar-toggle')) { //if sidebar exists and you click outside of it
        setSidebarVisible(false)
      }
    }

  document.addEventListener('click', handleClickOutside)

  return () => {
    document.removeEventListener('click', handleClickOutside)
  }
}, [])

  return (
    <>
    <div className="app-container">
    <nav>
      <div className="nav-container">
        <h1 className="title">Timpani Player and Tuner Online</h1>
        <button className="sidebar-toggle" onClick={() => setSidebarVisible(true)}>Menu</button>
      </div>
    </nav>

    <aside ref={sidebarRef} className={`sidebar ${isSidebarVisible ? 'visible' : ''}`}>
      <Link to="/">Home</Link>
      <Link to="/Timpani">Timpani</Link>
      <Link to="/Interval">Interval</Link>
      <Link to="/About">About</Link>
    </aside>
    </div>
    <Routing />
    </>
  )
}

export default App

