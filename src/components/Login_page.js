import React from "react";
import './Login_page.css'
function Login_page() {
    return (
        <>
            <div className="login-container">
                <div className="left-section" style={{height: '500px'}}>
                    <div className="left-content">
                        <h2>Login</h2>
                        <p>Get access to your Orders, Wishlist and Recommendations</p>
                    </div>
                    <div className="illustration">
                        <div className="shopping-illustration">
                            <div className="cloud" />
                            <div className="laptop" />
                            <div className="shopping-bag-left" />
                            <div className="shopping-bag-right" />
                        </div>
                    </div>
                </div>
                <div className="right-section">
                    <div className="input-field">
                        <input type="text" placeholder=" " id="email-mobile" required />
                        <label htmlFor="email-mobile">Enter Email/Mobile number</label>
                    </div>
                    <div className="terms-text">
                        By continuing, you agree to Flipkart's <a href="#">Terms of Use</a> and <a href="#">Privacy Policy</a>.
                    </div>
                    <button className="otp-button">Request OTP</button>
                    <div className="new-user">
                        New to Flipkart? <a href="#">Create an account</a>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Login_page