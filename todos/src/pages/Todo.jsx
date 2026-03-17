import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { FaRegClock } from "react-icons/fa6";
import { IoCheckmarkDoneCircleOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';


export default function () {

    const [todos, setTodos] = useState([])

    const navigate = useNavigate()

    const fetchTodos = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/todos')
            const data = await response.json()
            setTodos(data)
        } catch (error) {
            console.error('Error fetching todos:', error)
            toast.error('Failed to fetch todos')
        }
    }

    const handleBox = (id) => {
        toast('Todo clicked')
        navigate(`/details/${id}`)
    }

    useEffect(() => {
        fetchTodos()
    }, [])


    return (

        <div className=' bg-[url("/src/assets/log-bg.jpg")] bg-cover bg-center w-full h-screen flex flex-col items-center justify-start py-5'>
            <div className='bg-white/70 w-3/4 py-2 rounded-full px-20 flex flex-row items-center justify-between'>
                <h1 className='text-3xl font-bold  text-blue-400'>TODOS</h1>

                <div className='flex-row gap-5 py-2 hidden md:flex'>
                    <p className='text-gray-700 rounded-full bg-white py-1 shadow-sm shadow-black/10 px-10'>Total {todos.length}</p>
                    <p className='text-green-400 rounded-full bg-white py-1 shadow-sm shadow-black/10 px-10'>Done {todos.filter(todo => todo.completed).length}</p>
                    <p className='text-red-400 rounded-full bg-white py-1 shadow-sm shadow-black/10 px-10'>Pending {todos.filter(todo => !todo.completed).length}</p>
                </div>

            </div>
            <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-5 w-3/4 mx-auto h-screen overflow-y-scroll'>
                {todos.map(todo => (
                    <div className='bg-white rounded-lg shadow-md p-5 cursor-pointer' key={todo.id}>
                        <div className=' '>
                            <div className='flex flex-row justify-between'>

                                <p className='text-gray-400'>#{todo.id}</p>
                                <div className='flex justify-center items-center gap-2'>
                                    <p className={todo.completed ? 'text-green-500' : 'text-red-400'}>
                                        {todo.completed ? <IoCheckmarkDoneCircleOutline className='' /> : <FaRegClock />}
                                    </p>
                                    <p className={todo.completed ? 'text-green-500' : 'text-red-500'}>
                                        {todo.completed ? 'Done' : 'Pending'}
                                    </p>
                                </div>
                            </div>
                            <div className='bg-gray-300 h-0.5 my-2'></div>
                        </div>
                        <div key={todo.id} onClick={() => handleBox(todo.id)} className='flex items-center gap-3 bggrey-200 p-3 rounded-lg'>
                            <p>{todo.title}</p>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
