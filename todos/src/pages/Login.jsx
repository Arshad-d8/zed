import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Login() {

    const Navigate = useNavigate()

    const [password, setPassword] = useState('')
    const [name, setName] = useState('')

    const LogName= 'admin'
    const LogPassword = 'admin'

    const handleSubmit = (e) => {
        e.preventDefault()  
        if(name === LogName && password === LogPassword){
            toast('Login successful')
            Navigate('/todo')
        }else{
            toast('Login failed')
        }
    }


    return (
        <div className='w-full h-screen flex items-center justify-center bg-[url("/src/assets/log-bg.jpg")] bg-cover bg-center'>
            <form onSubmit={handleSubmit} className='flex flex-col items-center justify-center gap-5 bg-white/5 shadow-2xl p-10 rounded-2xl w-100'>

                <div className='w-full'>
                    <p className='text-black'>Name</p>
                    <input className=' bg-white rounded w-full p-2 mt-1' type="name" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className='w-full'>
                    <p className='text-black'>Password</p>
                    <input className=' bg-white rounded w-full p-2 mt-1' type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <button type='submit' className=' w-full bg-blue-500 text-white cursor-pointer py-2 rounded-md text-base'>Sign Up</button>

            </form >
        </div >
    )
}
