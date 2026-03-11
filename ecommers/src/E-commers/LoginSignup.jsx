import React, { useState } from 'react'
import './LoginSignup.css'
import SucessOtp from './SuccesOtp/SucessOtp';

const LoginSignup = () => {

  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const[checkbox,setCheckbox]=useState(false)
  const[otpSent,setOtpSent]=useState(false);
  const[generateOtp,setGenerateOtp]=useState(null);
  const[enteredOtp,setEnteredOtp]=useState("");
  const[isVerified,setIsverified]=useState(false);

  const handleSendOtp=(e)=>{

    e.preventDefault();

    if (!name || !email ||!password ||!checkbox ){
      alert ("✍️ please fill all field and  accept terms")
      return;
    }

    const otp=Math.floor(1000 +Math.random()*9000);
    setGenerateOtp(otp);
    setOtpSent(true);
    console.log(`Your OTP is:${otp}`);
  }

  const handleVerifyOtp=(e)=>{
    e.preventDefault();
    if(parseInt(enteredOtp) === generateOtp ){
      setIsverified(true);
      setName('');
      setEmail('');
      setPassword('');
      setEnteredOtp('');
    }
    else{
      alert("invalid otp")
    }
  }
  

  return (
    <form action="">
    <div className='loginsignup'>
      <div className="loginsingup-container">
        <h1>Sign Up</h1>
        <div className="loginsingup-fields">
          <input type="text" placeholder='Your Name' required
          value={name} onChange={e=>setName(e.target.value)} 
          
           />

          <input type="email" placeholder='Email Address' required
          value={email} onChange={e => setEmail(e.target.value)}
          
          
          />
          <input type="password" placeholder='Enter Password' required
          value={password} onChange={ e=> setPassword (e.target.value)}
         />

        </div>
       
        {!otpSent ? (

        <button onClick={handleSendOtp}  className='continue-button'>Continue</button>
      ):(
         <div className='otp-container'>
         <input
    type="text"
    placeholder="Enter OTP"
    value={enteredOtp}
    onChange={e => setEnteredOtp(e.target.value)}
    />
         <button onClick={handleVerifyOtp}>Veriy OTP</button>
          {isVerified && <SucessOtp/>}
         </div>
      )}
       
        <p className='loginsignup-login'> Already have an account?<span>Login here</span></p>
        <div className="loginsignup-agree">
          <input type="checkbox" value={checkbox} onChange={e=>setCheckbox(e.target.checked) } required/>
          <p>By contine,I agree to the terms of use & privacy policy.</p>
        </div>
      </div>
     
    </div>
    </form>

  )
}

export default LoginSignup
