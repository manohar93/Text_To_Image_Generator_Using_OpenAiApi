import React, { useContext } from 'react'
import { assets, plans } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'
import { motion } from 'framer-motion'
import './BuyCredit.css'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'

const BuyCredit = () => {

  const {user, backendUrl, loadCreditsData, token, setShowLogin} = useContext(AppContext)

  const navigate = useNavigate()  


  const initPay = async(order)=>{
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Credits Payment',
      description: 'Credits Payment',
      receipt: order.receipt,
      handler: async (response) =>{
        console.log(response);
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const paymentRazorpay = async (planId) =>{
    try {
      if(!user){
        setShowLogin(true)
      }

      const response = await axios.post(backendUrl + '/api/user/pay-razor', {planId}, 
        {headers: {token}})

        const data = response.data;

        if(data.success && data.order){
          initPay(data.order)
        }

    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <motion.div
    initial={{opacity:0.2, y:100}}
    transition={{duration:1}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{once: true}}
    className="buy-credit-container">
        <button className="plans-button">Our Plans</button>
        <h1 className="plans-heading">Choose the plans</h1>

        <div className="plans-list">
          {plans.map((item, index)=>(
            <div key={index} className="plan-card">
              <img src={assets.logo_icon} alt='lock icon'className="plan-icon"/>
              <p className="plan-id">{item.id}</p>
              <p className="plan-desc">{item.desc}</p>
              <p className="plan-price">
                <span className="price-amount">${item.price}</span> / {item.credits} credits
              </p>
              <button onClick={()=> paymentRazorpay(item.id)}
               className='plans-button full-width'>
                { user ? 'Purchase' : 'Get Started' }
              </button>
            </div>
          ))}
        </div>

    </motion.div>
  )
}

export default BuyCredit