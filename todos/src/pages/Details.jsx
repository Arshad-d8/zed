import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FaRegClock } from "react-icons/fa6";
import { IoCheckmarkDoneCircleOutline } from "react-icons/io5";

export default function Details() {

    const [todos, setTodos] = useState('')

    const navigate = useNavigate()
    const {id} = useParams()

    const fetchTodos = async () => {
        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
            const data = await response.json()
            console.log(data)
            setTodos(data)
        } catch (error) {
            console.error('Error fetching todos:', error)
            toast.error('Failed to fetch todos')
        }
    }

    useEffect(() => {
        fetchTodos()
    }, [])

    return (
        <div className=' bg-[url("/src/assets/log-bg.jpg")] bg-cover bg-center w-full h-screen flex flex-col items-center justify-start py-5'>
            <div className='bg-white/70 w-3/4 py-2 rounded-full px-20 flex flex-row items-center justify-between'>
                <h1 onClick={()=>navigate("/todo")} className='text-3xl font-bold  text-blue-400 cursor-pointer'>TODOS</h1>
            </div>
            <div className='content-center h-screen w-1/2'>
                
                    <div className='bg-white rounded-lg shadow-md p-10 ' key={todos.id}>
                        <div className=' '>
                            <div className='flex flex-row justify-between'>

                                <p className='text-gray-400'>#{todos.id}</p>
                                <div className='flex justify-center items-center gap-2'>
                                    <p className={todos.completed ? 'text-green-500' : 'text-red-400'}>
                                        {todos.completed ? <IoCheckmarkDoneCircleOutline className='' /> : <FaRegClock />}
                                    </p>
                                    <p className={todos.completed ? 'text-green-500' : 'text-red-500'}>
                                        {todos.completed ? 'Done' : 'Pending'}
                                    </p>
                                </div>
                            </div>
                            <div className='bg-gray-300 h-0.5 my-2'></div>
                        </div>
                        <div key={todos.id} className=' items-center gap-3 p-10 rounded-lg'>
                            <p className='text-center text-3xl text-gray-700'>{todos.title}</p>

                        </div>
                        <div className='flex flex-col gap-2 justify-center mt-4'>
                            <button className='bg-blue-500 text-white text-xl py-1 rounded-2xl cursor-pointer'>Done</button>
                            <button className='bg-blue-400 text-white text-xl py-1 rounded-2xl cursor-pointer' onClick={() => navigate('/todo')}>Back</button>
                        </div>
                    </div>
              
            </div>
        </div>
    )
}
