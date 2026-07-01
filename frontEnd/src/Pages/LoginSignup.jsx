// import React from 'react'
// import "../CSS/loginSignup.css"
// const LoginSignup = () => {
//   return (
//     <div className='Loginsignup'>
//       <div className="loginsignup-container">
//         <h1>Sign Up</h1>
//         <div className="loginsignup-fields">
//           <input type="text" placeholder='your name'/>
//           <input type="email" placeholder='Email Address'/>
//            <input type="password" placeholder='Password'/>
//            <button>cintinue</button>
//         </div>
//         </div>
        
//         <p className="loginsignup">
//           Already have an accunt? <span>Login here</span>
//         </p>
//         <div className="loginsignup-agree">
//           <input type="checkbox"  name='' id=''/>
//           <p>By continuing, i agree to the terms of use & privacy policy.</p>
//         </div>
//       </div>
   
//   )
// }

// export default LoginSignup

import React from 'react'
import "../CSS/loginSignup.css"

const LoginSignup = () => {
  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>Sign Up</h1>

        <div className="loginsignup-fields">
          <input type="text" placeholder='Your Name' />
          <input type="email" placeholder='Email Address' />
          <input type="password" placeholder='Password' />
        </div>

        <button>Continue</button>

        <p className="loginsignup-login">
          Already have an account? <span>Login here</span>
        </p>

        <div className="loginsignup-agree">
          <input type="checkbox" name='' id='' />
          <p>
            By continuing, I agree to the terms of use & privacy policy.
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup