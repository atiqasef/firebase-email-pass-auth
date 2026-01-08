import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import React, { useState } from 'react'
import { auth } from '../firebase.init';
import { FaEye } from 'react-icons/fa';
import { FaEyeSlash } from 'react-icons/fa6';
import { Link } from 'react-router';

export default function SignUp() {


    const [errorMessage, setErrorMessage] = useState('');
    const [success, setSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);



    const handleSubmit = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const terms = e.target.terms.checked;
        console.log(email,password, terms);
        setErrorMessage('');
        setSuccess(false);
       if(!terms){
        setErrorMessage('Please accept the terms & conditions');
        return;
       }

        const passwordExm = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/;
        if (passwordExm.test(password) === false) {
            setErrorMessage('password must be in 6 character');
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then((result) => {
                console.log(result);
               
                sendEmailVerification(auth.currentUser)
            .then(() => {
                 setSuccess(true);
            })
            })
            .catch(error => {
                setErrorMessage(error.message);
            }
            );
            

    }
    return (

        <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <h1 className="text-3xl font-bold">Please SignUp now!</h1>
                <form onSubmit={handleSubmit}>
                    <label className="label">Email</label>
                    <input type="email" name='email' className="input" placeholder="Email" />
                    <label className="label mt-4">Password</label>
                    <div className='relative  '>
                        <input type={showPassword ? 'text' : 'password'}
                            name='password'
                            className="input"
                            placeholder="Password" />
                        <button onClick={() => { setShowPassword(!showPassword) }} className='btn btn-xs absolute top-2 right-6 '>{showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}</button>
                    </div>
                    <label className="label mt-2">
                        <input type="checkbox" name='terms' className="checkbox" />
                        Accept Terms & Condition
                    </label>
                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">SignUp</button>
                </form>
                <p>Already have an account? please <Link className='text-blue-500 underline' to='/login'>Login</Link></p>
                {
                    errorMessage && <p className='text-red-500'> {errorMessage}</p>
                }
                {
                    success && <p className='text-green-500'>User has created successfully</p>
                }
            </div>
        </div>

    )
}
