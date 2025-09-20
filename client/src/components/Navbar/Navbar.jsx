// import React, { useState } from 'react'
// import { assets } from '../../assets/assets'
// import { Link } from 'react-router-dom'

// const Navbar = () => {

//     const [user, setUser] = useState(null);

//   return (
//     <div className='flex item-center justify-between py-4'>
//         <Link to='/'>
//             <img src={assets.logo} alt="" className='w-28
//         sm:w-32 lg:w-40'/>
//         </Link>

//         <div>
//             {
//             user ? 
//             <div></div>
//             :        
//             <div>
//                 <p>Pricing</p>
//                 <button>Login</button>
//             </div>
//             }

//         </div>
//     </div>
//   )
// }

// export default Navbar
// src/components/Navbar.jsx
import React, { useContext } from 'react';
import { assets } from '../../assets/assets';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css'; // Importing the CSS file
import { AppContext } from '../../context/AppContext';



const Navbar = () => {

  const {user, setShowLogin, logout, credit} = useContext(AppContext)
  
  const navigate = useNavigate()

  return (
    <div className="navbar-wrapper">
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="navbar-logo" />
      </Link>

      <div>
        {user ? 
          <div className='credit-container'>
            <button onClick={()=>navigate('/buy')} className='credit-button'>
                <img src={assets.credit_star} alt="" className="credit-icon"/>
                <p className='credit-text'>Credits left : {credit}</p>
            </button>
            <p className='profile-text'>Hi, {user.name}</p>
            <div className='profile-container'>
                <img src={assets.profile_icon} alt="" className='profile-icon'/>
                <div className='menu'>
                    <ul className='Logout-container'>
                        <li onClick={logout} className='Logout-info'>Logout</li>
                    </ul>
                </div>
            </div>
          </div>
         : 
          <div className="navbar-auth">
            <p onClick={()=>navigate('/buy')} 
            className="navbar-pricing">Pricing</p>
            <button onClick={()=>setShowLogin(true)} className="navbar-login">Login</button>
          </div>
        }
      </div>
    </div>
  );
};

export default Navbar;