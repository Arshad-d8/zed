import React from 'react'
import Login from './pages/Login'
import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Todo from './pages/Todo'
import Details from './pages/Details'

export default function App() {
  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"  
      />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/details/:id" element={<Details />} />
      </Routes>
    </div>
  )
}
