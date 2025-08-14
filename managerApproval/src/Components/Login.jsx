import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Manager from './Manager';
import Seller from './Seller';


const Login = () => {


    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const emailOfManager = "123@example.com"
    const passOfManager = "123"

    const handleSubmissionOfLogin = (e) => {
        e.preventDefault();
        if (email === emailOfManager && password === passOfManager) {
            navigate("/manager")
        } else {
            navigate("/seller")
        }
    }
    return (
        <div className='flex justify-center items-center'>
            <form onSubmit={(e) => {
                handleSubmissionOfLogin(e);
            }}>
                <div className='flex flex-col gap-1 bg-gray-400'>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter your email' className='bg-slate-700 text-white font-bold p-3' />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Enter your password ' className='bg-slate-700 text-white font-bold p-3' />
                </div>
                <div>
                    <button className='bg-red-500 px-4 py-2 rounded hover:scale-105 ease-in-out duration-200' type='submit'>Submit</button>
                </div>
            </form>

        </div>
    )
}

export default Login