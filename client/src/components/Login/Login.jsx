// import React, { useContext, useEffect, useState } from 'react'
// import { assets } from '../../assets/assets'
// import { AppContext } from '../../context/AppContext'
// import { motion } from 'framer-motion'
// import axios from 'axios'
// import './Login.css'
// import { toast } from 'react-toastify'

// const Login = () => {

//     const [state, setState] = useState('Login')
//     const {setShowLogin, backendUrl, setToken, setUser} = useContext(AppContext)

//     const [name, setName] = useState('')
//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')


//     const onSubmitHandler = async (e) =>{
//         e.preventDefault();

//         try {
            
//             if(state === 'Login'){
//                 const {data} = await axios.post(backendUrl + '/api/user/login', {email, password})
                
//                 if(data.success){
//                     setToken(data.token)
//                     setUser(data.user)
//                     localStorage.setItem('token', data.token)
//                     setShowLogin(false)
//                 }else{
//                     toast.error(data.message)
//                 }
//             }else{
//                 const {data} = await axios.post(backendUrl + '/api/user/register', {name, email, password})
                
//                 if(data.success){
//                     setToken(data.token)
//                     setUser(data.user)
//                     localStorage.setItem('token', data.token)
//                     setShowLogin(false)
//                 }else{
//                     toast.error(data.message)
//                 }
//             }

//         } catch (error) {
//             toast.error(error.message)
//         }
//     }


//     useEffect(()=>{
//         document.body.style.overflow = 'hidden';

//         return () =>{
//             document.body.style.overflow = 'unset';
//         }
//     },[])

//     return (
    
//     <div 
//     className='login-overlay'>

//         <motion.form onSubmit={onSubmitHandler}
//         initial={{opacity:0.2, y:50}}
//         transition={{duration:0.3}}
//         whileInView={{opacity: 1, y: 0}}
//         viewport={{once: true}}
//         className='login-form'>
//             <h1 className='login-title'>{state}</h1>
//             <p className='login-subtitle'>Welcome back! Please sign in to continue</p>

//             {state !== 'Login' && <div className='input-group'>
//                 <img src={assets.user_icon} width={10} alt="User Icon" />
//                 <input onChange={e => setName(e.target.value)}
//                 value={name} type="text" placeholder='Full Name' 
//                 className='input-field' required/>
//             </div>}

//             <div className='input-group'>
//                 <img src={assets.email_icon} alt="Email Icon" />
//                 <input onChange={e => setEmail(e.target.value)}
//                 value={email} type="email" placeholder='Email id' 
//                 className='input-field' required/>
//             </div>

//             <div className='input-group'>
//                 <img src={assets.lock_icon} alt="Lock Icon" />
//                 <input onChange={e => setPassword(e.target.value)}
//                 value={password} type="password" placeholder='Password' 
//                 className='input-field' required/>
//             </div>

//             <p className='forgot-password'>Forgot password</p>

//             <button className='submit-button'>{state === 'Login' ? 'Login' : 'create account'}</button>

//             { state === 'Login' ? <p className='toggle-text'>Don't have an account ? 
//                 <span className='toggle-link' 
//                 onClick={()=>setState('Sign Up')}>Sign Up
//                 </span>
//             </p>
//             :
//             <p className='toggle-text'>Already have an account ? 
//                 <span className='toggle-link'
//                 onClick={()=>setState('Login')}>Login
//                 </span>
//             </p>}

//             <img onClick={()=>setShowLogin(false)}
//              src={assets.cross_icon} alt="Close" 
//              className='close-icon'/>

//         </motion.form>
//     </div>
//   )
// }

// export default Login

import React, { useContext, useEffect, useState } from 'react';
import { assets } from '../../assets/assets';
import { AppContext } from '../../context/AppContext';
import { motion } from 'framer-motion';
import axios from 'axios';
import './Login.css';
import { toast } from 'react-toastify';

const Login = () => {
  const [state, setState] = useState('Login');
  const { setShowLogin, backendUrl, setToken, setUser } = useContext(AppContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      if (state === 'Login') {
        const { data } = await axios.post(`${backendUrl}/api/user/login`, { email, password });
        if (data.success) {
          setToken(data.token);
          setUser(data.user);
          localStorage.setItem('token', data.token);
          setShowLogin(false);
        } else {
          toast.error(data.message);
        }
      } else if (state === 'Sign Up') {
        const { data } = await axios.post(`${backendUrl}/api/user/register`, { name, email, password });
        if (data.success) {
          setToken(data.token);
          setUser(data.user);
          localStorage.setItem('token', data.token);
          setShowLogin(false);
        } else {
          toast.error(data.message);
        }
      } else if (state === 'Forgot') {
        const { data } = await axios.post(`${backendUrl}/api/user/forgot-password`, { email });
        if (data.success) {
          toast.success('Reset link sent to your email');
          setState('Login');
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className='login-overlay'>
      <motion.form
        onSubmit={onSubmitHandler}
        initial={{ opacity: 0.2, y: 50 }}
        transition={{ duration: 0.3 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className='login-form'
      >
        <h1 className='login-title'>{state}</h1>
        <p className='login-subtitle'>
          {state === 'Forgot'
            ? 'Enter your email to reset your password'
            : 'Welcome back! Please sign in to continue'}
        </p>

        {state === 'Sign Up' && (
          <div className='input-group'>
            <img src={assets.user_icon} width={10} alt='User Icon' />
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              type='text'
              placeholder='Full Name'
              className='input-field'
              required
            />
          </div>
        )}

        {(state !== 'Sign Up' || state === 'Forgot') && (
          <div className='input-group'>
            <img src={assets.email_icon} alt='Email Icon' />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type='email'
              placeholder='Email id'
              className='input-field'
              required
            />
          </div>
        )}

        {state !== 'Forgot' && (
          <div className='input-group'>
            <img src={assets.lock_icon} alt='Lock Icon' />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type='password'
              placeholder='Password'
              className='input-field'
              required
            />
          </div>
        )}

        {state === 'Login' && (
          <p className='forgot-password' onClick={() => setState('Forgot')}>
            Forgot password?
          </p>
        )}

        <button className='submit-button'>
          {state === 'Login' ? 'Login' : state === 'Sign Up' ? 'Create Account' : 'Send Reset Link'}
        </button>

        {state === 'Login' ? (
          <p className='toggle-text'>
            Don't have an account?{' '}
            <span className='toggle-link' onClick={() => setState('Sign Up')}>
              Sign Up
            </span>
          </p>
        ) : state === 'Sign Up' ? (
          <p className='toggle-text'>
            Already have an account?{' '}
            <span className='toggle-link' onClick={() => setState('Login')}>
              Login
            </span>
          </p>
        ) : (
          <p className='toggle-text'>
            Remembered your password?{' '}
            <span className='toggle-link' onClick={() => setState('Login')}>
              Login
            </span>
          </p>
        )}

        <img
          onClick={() => setShowLogin(false)}
          src={assets.cross_icon}
          alt='Close'
          className='close-icon'
        />
      </motion.form>
    </div>
  );
};

export default Login;
