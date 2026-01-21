import React, { useEffect, useState } from "react";
import './Product_detail.css'
import { useParams } from "react-router-dom";

function Product_detail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Product not found');
                }
                return res.json();
            })
            .then(data => {
                setProduct(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div style={{ padding: '50px', textAlign: 'center' }}>Loading...</div>;
    }

    if (error) {
        return <div style={{ padding: '50px', textAlign: 'center' }}>Error: {error}</div>;
    }

    if (!product) {
        return <div style={{ padding: '50px', textAlign: 'center' }}>Product not found</div>;
    }

    return (
        <>
            <div className="main">
                <div className="left-section">
                    <img src={product.image} alt={product.title}></img>
                    <div className="button-group">
                        <button className="but-1">ADD TO CART</button>
                        <button className="but-2">BUY NOW</button>
                    </div>
                </div>
                <div className="right-section">
                    <div className="breadcrumb">
                        <a href="#">Home</a>
                        <span>›</span>
                        <a href="#">{product.category}</a>
                        <span>›</span>
                        <span>{product.title}...</span>
                        <button className="share-btn">Share</button>
                    </div>
                    <h1 className="pro-title">
                        {product.title}
                    </h1>
                    <div className="rating-section">
                        <div className="rating-badge">{product.rating?.rate || 'N/A'}</div>
                        <div className="rating-text">{product.rating?.rate || 0} Ratings &amp; {product.rating?.count || 0} Reviews</div>
                        <div className="assured-badge">
                            <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_9e47c1.png" alt />
                        </div>
                    </div>
                    <div className="price-section">
                        <div className="special-price">Special price</div>
                        <div className="price-container">
                            <div className="current-price">₹{Math.round(product.price * 83)}</div>
                            <div className="original-price">₹{Math.round(product.price * 100)}</div>
                            <div className="discount">17% off</div>
                            <span className="info-icon">ⓘ</span>
                        </div>
                        <div className="protect-fee">+ ₹29 Protect Promise Fee <a href="#">Learn more</a></div>
                        <div className="delivery-info">Secure delivery by 11 Sep, Thursday</div>
                    </div>
                    <div className="offers-section">
                        <h3>Available offers</h3>
                        <div className="offer-item">
                            <div className="offer-text">
                                <img src="https://rukminim2.flixcart.com/www/36/36/promos/06/09/2016/c22c9fc4-0555-4460-8401-bf5c28d7ba29.png?q=90" alt style={{ height: 20 }} />
                                <strong>Bank Offer</strong> Get 10% off upto ₹50 on minimum order value of ₹250 <a href="#" className="tnc">T&amp;C</a>
                            </div>
                        </div>
                        <div className="offer-item">
                            <div className="offer-text">
                                <img src="https://rukminim2.flixcart.com/www/36/36/promos/06/09/2016/c22c9fc4-0555-4460-8401-bf5c28d7ba29.png?q=90" alt style={{ height: 20 }} />
                                <strong>Bank Offer</strong> 5% cashback on Flipkart Axis Bank Credit Card upto ₹4,000 per
                                statement
                                quarter <a href="#" className="tnc">T&amp;C</a>
                            </div>
                        </div>
                        <div className="offer-item">
                            <div className="offer-text">
                                <img src="https://rukminim2.flixcart.com/www/36/36/promos/06/09/2016/c22c9fc4-0555-4460-8401-bf5c28d7ba29.png?q=90" alt style={{ height: 20 }} />
                                <strong>Bank Offer</strong> 5% cashback on Flipkart SBI Credit Card upto ₹4,000 per calendar
                                quarter
                                <a href="#" className="tnc">T&amp;C</a>
                            </div>
                        </div>
                        <div className="offer-item">
                            <div className="offer-text">
                                <img src="https://rukminim2.flixcart.com/www/36/36/promos/06/09/2016/c22c9fc4-0555-4460-8401-bf5c28d7ba29.png?q=90" alt style={{ height: 20 }} />
                                <strong>Special Price</strong> Get extra 17% off (price inclusive of cashback/coupon) <a href="#" className="tnc">T&amp;C</a>
                            </div>
                        </div>
                    </div>

                    <div className="description-section">
                        <div className="description-title">Description</div>
                        <div className="description-text" style={{ marginLeft: 20 }}>
                            {product.description}
                        </div>
                    </div>
                    <div>
                        <div className="purchase-options">
                            <div className="option">
                                <input type="radio" id="no-exchange" name="purchase-option" defaultChecked />
                                <label htmlFor="no-exchange" className="option-label">Buy without Exchange</label>
                                <div className="option-price">₹6,499</div>
                            </div>
                            <div className="option">
                                <input type="radio" id="with-exchange" name="purchase-option" />
                                <label htmlFor="with-exchange" className="option-label">Buy with Exchange</label>
                                <div className="option-discount">up to ₹220 off</div>
                            </div>
                            <div className="exchange-note">
                                Enter pincode to check if exchange is available
                            </div>
                        </div>
                        <div className="warranty-section">
                            <div className="acer-logo">acer</div>
                            <div className="warranty-info">
                                <span className="warranty-text">3 Year Warranty</span>
                                <a href="#" className="know-more">Know More</a>
                            </div>
                        </div>
                        <div className="product-options">
                            <div className="option-group">
                                <div className="option-label">Display Size</div>
                                <div className="size-options" style={{ marginRight: 150 }}>
                                    <button className="size-btn active">23.8 inch</button>
                                    <button className="size-btn">27 inch</button>
                                </div>
                            </div>
                            <div className="option-group">
                                <div className="option-label">Color</div>
                                <div className="color-options" style={{ marginRight: 150 }}>
                                    <div className="color-option active">
                                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhIiB4MT0iMCIgeTE9IjAiIHgyPSIxMDAiIHkyPSIxMDAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjMDA3NGQ5Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDA1YmI5Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSJ1cmwoI2EpIi8+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMTUiIGZpbGw9IiMwMDAwMDAiLz48L3N2Zz4=" alt="Monitor Color 1" />
                                    </div>
                                    <div className="color-option">
                                        <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMCIgeTE9IjAiIHgyPSIxMDAiIHkyPSIxMDAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZmZjMTA3Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmY5NDA3Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSJ1cmwoI2IpIi8+PC9zdmc+" alt="Monitor Color 2" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="delivery-section">
                            <div className="delivery-label">Delivery &nbsp; &nbsp; &nbsp;</div>
                            <div>
                                <div className="pincode-input">
                                    <input type="text" placeholder="Enter Delivery Pincode" />
                                    <button className="check-btn">Check</button>
                                </div>
                                <div className="delivery-info">
                                    <div className="delivery-date">Delivery by 11 Sep, Thursday <span className="help-icon">?</span></div>
                                    <div className="delivery-condition">if ordered before 8:59 PM</div>
                                </div>
                                <a href="#" className="view-details">View Details</a>
                            </div>
                        </div>
                        <div className="features-section">
                            <div className="asdf">
                                <div className="section-title">Highlights &nbsp;</div>
                                <ul className="feature-list">
                                    <li className="feature-item">Panel Type: IPS Panel</li>
                                    <li className="feature-item">Screen Resolution Type: Full HD</li>
                                    <li className="feature-item">Brightness: 250 nits</li>
                                    <li className="feature-item">Response Time: 1 ms | Refresh Rate: 144 Hz</li>
                                    <li className="feature-item">HDMI Ports - 1</li>
                                </ul>
                            </div>
                            <div className="asdf">
                                <div className="section-title">Easy Payment Options &nbsp;</div>
                                <ul className="feature-list">
                                    <li className="payment-item">EMI starting from ₹229/month</li>
                                    <li className="payment-item">Cash on Delivery</li>
                                    <li className="payment-item">Net banking &amp; Credit/ Debit/ ATM card</li>
                                </ul>
                                <a href="#" className="view-details">View Details</a>
                            </div>
                        </div>
                        <div className="seller-section">
                            <div className="section-title">Seller &nbsp;</div>
                            <div>
                                <div className="seller-name">
                                    <a href="#" className="seller-link">SVPeripherals</a>
                                    <div className="seller-rating">4.4</div>
                                </div>
                                <ul className="seller-features">
                                    <li className="seller-feature">7 Days Brand Support <span className="help-icon">?</span></li>
                                    <li className="seller-feature">GST invoice available <span className="help-icon">?</span></li>
                                </ul>
                                <a href="#" className="see-other-sellers">See other sellers</a>
                            </div>
                        </div>
                        <div className="description-section">
                            <div className="description-title">Description</div>
                            <div className="description-text" style={{ marginLeft: 20 }}>
                                This Acer EK-Series Monitor offers vibrant Full HD resolution, delivering sharp, lifelike
                                colors. With
                                IPS technology and a 178° wide viewing angle, enjoy consistent, accurate visuals from any position.
                                BlueLightShield protects your eyes from strain, while the adjustable tilt and VESA compatibility
                                ensure
                                comfort and flexibility. Easy connectivity keeps you in sync with your devices, making it an ideal
                                choice for
                            </div>
                        </div>
                        
                        <br />
                        <p />
                        <div className="specifications">
                            <h2 style={{ marginBottom: 30, border: '1px solid rgba(0, 0, 0, 0.30)', padding: 10 }}>Specifications</h2>
                            <div className="section-Warranty">
                                <h2>Warranty</h2>
                                <div className="spec-row">
                                    <div>Warranty Summary</div>
                                    <div>3 Year Warranty</div>
                                </div>
                                <div className="spec-row">
                                    <div>Covered in Warranty</div>
                                    <div>Manufacturing Defect</div>
                                </div>
                                <div className="spec-row">
                                    <div>Not Covered in Warranty</div>
                                    <div>Physical Damage</div>
                                </div>
                                <div className="spec-row">
                                    <div>Domestic Warranty</div>
                                    <div>3 Year</div>
                                </div>
                            </div>
                            <div className="section-audio-features">
                                <div style={{ borderTop: '1px solid rgba(0, 0, 0, 0.30)', padding: 5, marginTop: 10 }} />
                                <h2>Audio Features</h2>
                                <div className="spec-row">
                                    <div>Speakers</div>
                                    <div>No, 0 Speaker with 0 W Power Output Per Speaker</div>
                                </div>
                                <div className="spec-row">
                                    <div>Inbuilt Speaker</div>
                                    <div>No</div>
                                </div>
                                <div className="spec-row">
                                    <div>Number of Speakers</div>
                                    <div>0</div>
                                </div>
                            </div>
                            <div className="section-general">
                                <div style={{ borderTop: '1px solid rgba(0, 0, 0, 0.30)', padding: 5, marginTop: 10 }} />
                                <h2>General</h2>
                                <div className="spec-row">
                                    <div>Brand</div>
                                    <div>Acer</div>
                                </div>
                                <div className="spec-row">
                                    <div>Model Name</div>
                                    <div>EK240Y F6</div>
                                </div>
                                <div className="spec-row">
                                    <div>Series</div>
                                    <div>EK-Series</div>
                                </div>
                                <div className="spec-row">
                                    <div>Color</div>
                                    <div>Black</div>
                                </div>
                                <div className="spec-row">
                                    <div>Display</div>
                                    <div>60.45 cm (23.8 inch) LED Display</div>
                                </div>
                                <div className="spec-row">
                                    <div>Backlight</div>
                                    <div>LED Backlit Backlight</div>
                                </div>
                                <div className="spec-row">
                                    <div>Panel Type</div>
                                    <div>IPS Panel</div>
                                </div>
                                <div className="spec-row">
                                    <div>Resolution</div>
                                    <div>1920 x 1080 pixels</div>
                                </div>
                                <div className="spec-row">
                                    <div>Screen Resolution Type</div>
                                    <div>Full HD</div>
                                </div>
                                <div className="spec-row">
                                    <div>Sales Package</div>
                                    <div>Monitor, Stand, Power Cord, Manual, HDMI Cable</div>
                                </div>
                                <div className="spec-row">
                                    <div>Screen Form Factor</div>
                                    <div>Flat</div>
                                </div>
                                <div className="spec-row">
                                    <div>Model Year</div>
                                    <div>2025</div>
                                </div>
                                <div className="spec-row">
                                    <div>HD/FHD</div>
                                    <div>Yes</div>
                                </div>
                                <div className="spec-row">
                                    <div>Suitable For</div>
                                    <div>Home and Office</div>
                                </div>
                                <div className="spec-row">
                                    <div>Sync Compatibility</div>
                                    <div>Adaptive Sync</div>
                                </div>
                            </div>
                            <div className="section-connectivity">
                                <div style={{ borderTop: '1px solid rgba(0, 0, 0, 0.30)', padding: 5, marginTop: 10 }} />
                                <h2>Connectivity</h2>
                                <div className="spec-row">
                                    <div>HDMI</div>
                                    <div>Yes, 1 x HDMI 1.4 Port</div>
                                </div>
                                <div className="spec-row">
                                    <div>VGA</div>
                                    <div>Yes, D-Sub</div>
                                </div>
                                <div className="spec-row">
                                    <div>Display Port</div>
                                    <div>No</div>
                                </div>
                                <div className="spec-row">
                                    <div>USB</div>
                                    <div>0</div>
                                </div>
                                <div className="spec-row">
                                    <div>Audio Out</div>
                                    <div>No</div>
                                </div>
                            </div>
                            <div className="section-mounting-features">
                                <div style={{ borderTop: '1px solid rgba(0, 0, 0, 0.30)', padding: 5, marginTop: 10 }} />
                                <h2>Mounting Features</h2>
                                <div className="spec-row">
                                    <div>Stand Tilt</div>
                                    <div>-5 to 20</div>
                                </div>
                                <div className="spec-row">
                                    <div>Wall Mounting</div>
                                    <div>100 x 100 mm</div>
                                </div>
                                <div className="spec-row">
                                    <div>Wall Mount Standard</div>
                                    <div>100 x 100</div>
                                </div>
                            </div>
                            <div className="section-additional-features">
                                <div style={{ borderTop: '1px solid rgba(0, 0, 0, 0.30)', padding: 5, marginTop: 10 }} />
                                <h2>Additional Features</h2>
                                <div className="spec-row">
                                    <div>Inbuilt Webcam</div>
                                    <div>No</div>
                                </div>
                                <div className="spec-row">
                                    <div>Plug and Play</div>
                                    <div>Yes</div>
                                </div>
                                <div className="spec-row">
                                    <div>System Requirements</div>
                                    <div>system_requirements</div>
                                </div>
                                <div className="spec-row">
                                    <div>Features</div>
                                    <div>Frameless</div>
                                </div>
                            </div>
                            <div className="section-dimensions">
                                <div style={{ borderTop: '1px solid rgba(0, 0, 0, 0.30)', padding: 5, marginTop: 10 }} />
                                <h2>Dimensions</h2>
                                <div className="spec-row">
                                    <div>Adjustable Height</div>
                                    <div>Yes</div>
                                </div>
                            </div>
                            <div className="section-display-features">
                                <div style={{ borderTop: '1px solid rgba(0, 0, 0, 0.30)', padding: 5, marginTop: 10 }} />
                                <h2>Display Features</h2>
                                <div className="spec-row">
                                    <div>HD Standard</div>
                                    <div>FHD (1920 x 1080)</div>
                                </div>
                                <div className="spec-row">
                                    <div>Number of Colors</div>
                                    <div>16.7 M Colors</div>
                                </div>
                                <div className="spec-row">
                                    <div>Maximum Refresh Rate</div>
                                    <div>144 Hz (Analog), 144 Hz (Digital)</div>
                                </div>
                                <div className="spec-row">
                                    <div>Aspect Ratio</div>
                                    <div>16:9</div>
                                </div>
                                <div className="spec-row">
                                    <div>Contrast Ratio</div>
                                    <div>1000:1, 100000000:1 (Dynamic)</div>
                                </div>
                                <div className="spec-row">
                                    <div>Horizontal Viewing Angle</div>
                                    <div>178° (2D), 178° (3D)</div>
                                </div>
                                <div className="spec-row">
                                    <div>Vertical Viewing Angle</div>
                                    <div>178° (2D)</div>
                                </div>
                                <div className="spec-row">
                                    <div>Brightness</div>
                                    <div>250 nits (cd), 250 Nits (SD)</div>
                                </div>
                                <div className="spec-row">
                                    <div>Pixel Pitch</div>
                                    <div>0.275 mm</div>
                                </div>
                                <div className="spec-row">
                                    <div>Color Gamut</div>
                                    <div>sRGB Over 99%</div>
                                </div>
                                <div className="spec-row">
                                    <div>Other Display Features</div>
                                    <div>FHD (1920x1080), 144 Hz refresh rate, flickerless, TNR (Tearless) Technology, Blue Light
                                        Filter,
                                        Acer ComfyView</div>
                                </div>
                            </div>
                            <div className="section-power-features">
                                <div style={{ borderTop: '1px solid rgba(0, 0, 0, 0.30)', padding: 5, marginTop: 10 }} />
                                <h2>Power Features</h2>
                                <div className="spec-row">
                                    <div>Power Output Per Speaker</div>
                                    <div>0</div>
                                </div>
                                <div className="spec-row">
                                    <div>Power Requirement</div>
                                    <div>AC 100 - 240 V</div>
                                </div>
                                <div className="spec-row">
                                    <div>Power Consumption</div>
                                    <div>0.5 W (Standby)</div>
                                </div>
                            </div>
                            <div className="section-touchscreen-features">
                                <div style={{ borderTop: '1px solid rgba(0, 0, 0, 0.30)', padding: 5, marginTop: 10 }} />
                                <h2>Touchscreen Features</h2>
                                <div className="spec-row">
                                    <div>Touchscreen Support</div>
                                    <div>No</div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Product_detail;