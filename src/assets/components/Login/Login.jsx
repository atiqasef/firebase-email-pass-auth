import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useRef, useState } from 'react'
import { Link } from 'react-router'
import { auth } from '../../../firebase.init';

export default function Login() {
 const emailRef = useRef();
  const [errorMessage, setErrorMessge] = useState('');
  const [success, setSuccess] = useState(false);


  const handleSubmit = e => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    setErrorMessge('');
    setSuccess(false);

    signInWithEmailAndPassword(auth, email, password)
    .then(result => {
      console.log(result.user);
      setSuccess(true);
    })
    .catch(error => {
      console.log(error);
      setErrorMessge(error.message);
    })


  }

  const handleEmail = () => {
   const email = emailRef.current.value;
   sendPasswordResetEmail(auth,email)
   .then(()=>{
    alert('A password has been sent to your email!');
   })
   .catch(error=> {
    setErrorMessge(error.message);
   })
  }
  return (

  
    <div className="card bg-base-100 mt-15 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-5xl font-bold">Login now!</h1>
        <form onSubmit={handleSubmit}>
          <label className="label">Email</label>
          <input type="email" name='email' ref={emailRef} className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          <div onClick={handleEmail}><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
          <p>New in this website? please <Link className='text-blue-500 underline' to='/signUp'>SignUp</Link></p>
        </form>
        {
          errorMessage && <p className='text-red-500'>{errorMessage}</p>
        }
        {
          success && <p className='text-green-500'>Login Successful</p>
        }
      </div>
    </div>
 
  )
}
