import React from "react";
import './Footer.css'
function Footer() {
    return (
        <>
            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-top">
                        <div className="footer-column">
                            <h3>About</h3>
                            <ul>
                                <li><a href="#">Contact Us</a></li>
                                <li><a href="#">About Us</a></li>
                                <li><a href="#">Careers</a></li>
                                <li><a href="#">Flipkart Stories</a></li>
                                <li><a href="#">Press</a></li>
                                <li><a href="#">Corporate Information</a></li>
                            </ul>
                        </div>
                        <div className="footer-column">
                            <h3>Group Companies</h3>
                            <ul>
                                <li><a href="#">Myntra</a></li>
                                <li><a href="#">Cleartrip</a></li>
                                <li><a href="#">Shopsy</a></li>
                            </ul>
                        </div>
                        <div className="footer-column">
                            <h3>Help</h3>
                            <ul>
                                <li><a href="#">Payments</a></li>
                                <li><a href="#">Shipping</a></li>
                                <li><a href="#">Cancellation &amp; Returns</a></li>
                                <li><a href="#">FAQ</a></li>
                            </ul>
                        </div>
                        <div className="footer-column">
                            <h3>Consumer Policy</h3>
                            <ul>
                                <li><a href="#">Cancellation &amp; Returns</a></li>
                                <li><a href="#">Terms Of Use</a></li>
                                <li><a href="#">Security</a></li>
                                <li><a href="#">Privacy</a></li>
                                <li><a href="#">Sitemap</a></li>
                                <li><a href="#">Grievance Redressal</a></li>
                                <li><a href="#">EPR Compliance</a></li>
                            </ul>
                        </div>
                        <div className="separator-line" />
                        <div className="footer-column">
                            <h3>Mail Us:</h3>
                            <div className="contact-info">
                                <p><strong>Flipkart Internet Private Limited,</strong></p>
                                <div className="address">
                                    <p>Buildings Alyssa, Begonia &amp;</p>
                                    <p>Clove Embassy Tech Village,</p>
                                    <p>Outer Ring Road, Devarabeesanahalli Village,</p>
                                    <p>Bengaluru, 560103,</p>
                                    <p>Karnataka, India</p>
                                </div>
                                <p><strong>Social:</strong></p>
                                <div className="social-icons">
                                    <a href="#" className="facebook">f</a>
                                    <a href="#" className="twitter">𝕏</a>
                                    <a href="#" className="youtube">▶</a>
                                    <a href="#" className="instagram">📷</a>
                                </div>
                            </div>
                        </div>
                        <div className="footer-column">
                            <h3>Registered Office Address:</h3>
                            <div className="contact-info">
                                <p><strong>Flipkart Internet Private Limited,</strong></p>
                                <div className="address">
                                    <p>Buildings Alyssa, Begonia &amp;</p>
                                    <p>Clove Embassy Tech Village,</p>
                                    <p>Outer Ring Road, Devarabeesanahalli Village,</p>
                                    <p>Bengaluru, 560103,</p>
                                    <p>Karnataka, India</p>
                                </div>
                                <div className="cin-info">
                                    <p>CIN : U51109KA2012PTC066107</p>
                                </div>
                                <div className="phone-numbers">
                                    <p>Telephone: <a href="#">044-45614700</a> / <a href="tel:044-67415800">044-67415800</a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <div className="footer-links">
                            <a href="#">
                                <span className="icon">🛒</span>
                                Become a Seller
                            </a>
                            <a href="#">
                                <span className="icon">📢</span>
                                Advertise
                            </a>
                            <a href="#">
                                <span className="icon">🎁</span>
                                Gift Cards
                            </a>
                            <a href="#">
                                <span className="icon">❓</span>
                                Help Center
                            </a>
                        </div>
                        <div className="copyright">
                            © 2007-2025 Flipkart.com
                        </div>
                        <div className="payment-methods">
                            <div style={{ background: 'white', padding: '2px 6px', borderRadius: 2, fontSize: 10, fontWeight: 'bold', color: '#1a237e', marginRight: 3 }}>
                                VISA</div>
                            <div style={{ background: 'white', padding: '2px 6px', borderRadius: 2, fontSize: 10, fontWeight: 'bold', color: '#eb001b', marginRight: 3 }}>
                                MC</div>
                            <div style={{ background: 'white', padding: '2px 6px', borderRadius: 2, fontSize: 10, fontWeight: 'bold', color: '#0079c1', marginRight: 3 }}>
                                MAESTRO</div>
                            <div style={{ background: 'white', padding: '2px 6px', borderRadius: 2, fontSize: 10, fontWeight: 'bold', color: '#1434cb', marginRight: 3 }}>
                                AMEX</div>
                            <div style={{ background: 'white', padding: '2px 6px', borderRadius: 2, fontSize: 10, fontWeight: 'bold', color: '#ff6600', marginRight: 3 }}>
                                DISCOVER</div>
                            <div style={{ background: 'white', padding: '2px 6px', borderRadius: 2, fontSize: 10, fontWeight: 'bold', color: '#002c5f', marginRight: 3 }}>
                                PAYPAL</div>
                            <div style={{ background: 'white', padding: '2px 6px', borderRadius: 2, fontSize: 10, fontWeight: 'bold', color: '#003087' }}>
                                NETBANKING</div>
                        </div>
                    </div>
                </div>
            </footer>

        </>
    )
}
export default Footer