import React, { useEffect, useState } from "react";
import './Main.css';
import { Link } from "react-router-dom";

function Main() {
    const [data, setData] = useState([])
    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => response.json())
            .then(data => {
                setData(data)
                console.log(data)
            });
    }, [])
    return (
        <>
            <div>
                <header className="flipkart-header" style={{ backgroundColor: 'white', color: 'black', marginBottom: 6 }}>
                    <div className="container">
                        <div className="row align-items-center g-0">
                            <div className="col-md-1">
                                <Link to="#" className="logo" style={{ color: 'rgba(15, 15, 221, 0.801)' }}>
                                    <i>Flipkart</i>
                                </Link>
                                <div>
                                    <small style={{ fontStyle: 'italic', fontSize: 11 }}>Explore <span style={{ color: 'var(--flipkart-yellow)' }}>Plus</span></small>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="search-container">
                                    <div className="search-bar">
                                        <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
                                        </svg>
                                        <input type="text" className="search-input" placeholder="Search for Products, Brands and More" autoComplete="off" />
                                    </div>
                                </div>
                            </div>
                            <div className="col-5">
                                <div className="header-links" style={{ marginLeft: 10 }}>
                                    <div className="dropdown-container">
                                        <div className="dropdown">
                                            <Link className="dropdown-toggle" to="/Login_page" data-bs-toggle="dropdown" aria-expanded="false" style={{ color: 'black' }}><i className="fas fa-user me-1" />
                                                Login</Link>
                                            <ul className="dropdown-menu">
                                                <li><Link className="dropdown-item" to="/Login_page" style={{ color: 'black' }}>New
                                                    Customer ?<span style={{ color: 'black', marginLeft: 50 }}>Sign
                                                        up</span></Link></li>
                                                <li>
                                                    <hr className="dropdown-divider" />
                                                </li>
                                                <li><Link className="dropdown-item" to="#" style={{ color: 'black' }}><i className="fas fa-user me-1" />&nbsp; My Profile</Link></li>
                                                <li><Link className="dropdown-item" to="/Flpkart_plus" style={{ color: 'black' }}><i className="fa-solid fa-plus" /> &nbsp; Flipkart Plus Zone</Link></li>
                                                <li><Link className="dropdown-item" to="#" style={{ color: 'black' }}><i className="fa-solid fa-box-open" /> &nbsp; Orders</Link></li>
                                                <li><Link className="dropdown-item" to="#" style={{ color: 'black' }}><i className="fa-solid fa-heart" /> &nbsp; Wishlists</Link></li>
                                                <li><Link className="dropdown-item" to="#" style={{ color: 'black' }}><i className="fa-solid fa-gift" /> &nbsp; Rewards</Link></li>
                                                <li><Link className="dropdown-item" to="#" style={{ color: 'black' }}><i className="fa-solid fa-credit-card" /> &nbsp; Gift Cards</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <Link to="#" style={{ color: 'black' }}><i className="fas fa-store me-1" /> Become a Seller</Link>
                                    <Link to="#" style={{ color: 'black' }}><i className="fas fa-shopping-cart me-1" /> Cart</Link>
                                    <div className="dropdown-container">
                                        <div className="dropdown">
                                            <Link className="dropdown-toggle" to="#" data-bs-toggle="dropdown" aria-expanded="false" style={{ color: 'black' }}><i className="fas fa-ellipsis-v me-1" /> More</Link>
                                            <ul className="dropdown-menu">
                                                <li><Link className="dropdown-item" to="/Notification" style={{ color: 'black' }}><i className="fa-solid fa-bell" />&nbsp; Notification Preferences</Link>
                                                </li>
                                                <li><Link className="dropdown-item" to="#" style={{ color: 'black' }}><i className="fa-solid fa-headphones" /> &nbsp; 24x7 Customer Care</Link>
                                                </li>
                                                <li><Link className="dropdown-item" to="#" style={{ color: 'black' }}><i className="fa-solid fa-arrow-trend-up" /> &nbsp; Advertise</Link></li>
                                                <li><Link className="dropdown-item" to="#" style={{ color: 'black' }}><i className="fa-solid fa-download" /> &nbsp; Download App</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
                <nav className="nav-bar" style={{ marginBottom: 6 }}>
                    <div className="container">
                        <div className="nav-categories">
                            <Link to="/Minutes" className="nav-item">
                                <div>
                                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/e00302d428f5c7be.png?q=100" alt />
                                    <div>Minutes</div>
                                </div>
                            </Link>
                            <Link to="/Mobiles" className="nav-item">
                                <div>
                                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/5f2ee7f883cdb774.png?q=100" alt />
                                    <div>Mobiles</div>
                                </div>
                            </Link>
                            <Link to="#" className="nav-item">
                                <div>
                                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/ff559cb9d803d424.png?q=100" alt />
                                    <div>Fashion</div>
                                </div>
                            </Link>
                            <Link to="#" className="nav-item">
                                <div>
                                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/af646c36d74c4be9.png?q=100" alt />
                                    <div>Electronics</div>
                                </div>
                            </Link>
                            <Link to="#" className="nav-item">
                                <div>
                                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/1788f177649e6991.png?q=100" alt />
                                    <div>Home &amp; Furniture</div>
                                </div>
                            </Link>
                            <Link to="/Tv_and_appliances" className="nav-item">
                                <div>
                                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/e90944802d996756.jpg?q=100" alt />
                                    <div>TV &amp; Appliances</div>
                                </div>
                            </Link>
                            <Link to="/Flight_booking" className="nav-item">
                                <div>
                                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/3c647c2e0d937dc5.png?q=100" alt />
                                    <div>Flight Bookings</div>
                                </div>
                            </Link>
                            <Link to="#" className="nav-item">
                                <div>
                                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/b3020c99672953b9.png?q=100" alt />
                                    <div>Beauty, Toys &amp; More</div>
                                </div>
                            </Link>
                            <Link to="#" className="nav-item">
                                <div>
                                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/e730a834ad950bae.png?q=100" alt />
                                    <div>Grocery</div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </nav>
                <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel" data-bs-interval={3000} style={{ width: 1480, marginLeft: 17 }}>
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to={0} className="active" aria-current="true" aria-label="Slide 1" />
                        <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to={1} aria-label="Slide 2" />
                        <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to={2} aria-label="Slide 3" />
                        <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to={3} aria-label="Slide 4" />
                        <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to={4} aria-label="Slide 5" />
                        <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to={5} aria-label="Slide 6" />
                    </div>
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src="https://rukminim2.flixcart.com/fk-p-flap/2020/340/image/705dfcfcdffd2671.jpg?q=60" className="d-block w-100" alt="..." />
                        </div>
                        <div className="carousel-item">
                            <img src="https://rukminim2.flixcart.com/fk-p-flap/2020/340/image/e5117445d2fc66ca.jpeg?q=60" className="d-block w-100" alt="..." />
                        </div>
                        <div className="carousel-item">
                            <img src="https://rukminim2.flixcart.com/fk-p-flap/2020/340/image/1338bd4fc60390d8.jpg?q=60" className="d-block w-100" alt="..." />
                        </div>
                        <div className="carousel-item">
                            <img src="https://rukminim2.flixcart.com/fk-p-flap/2020/340/image/5b309e98775e22e4.jpg?q=60" className="d-block w-100" alt="..." />
                        </div>
                        <div className="carousel-item">
                            <img src="https://rukminim2.flixcart.com/fk-p-flap/2020/340/image/2f5a6b3c1100ca4b.jpeg?q=60" className="d-block w-100" alt="..." />
                        </div>
                        <div className="carousel-item">
                            <img src="https://rukminim2.flixcart.com/fk-p-flap/2020/340/image/076c4f2ee87225d7.jpg?q=60" className="d-block w-100" alt="..." />
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true" />
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true" />
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
                <div className="row">
                    <div className="col-12">
                        <div className="row mb-5" style={{ backgroundColor: 'white', marginTop: 30, marginLeft: 15, marginRight: 15 }}>
                            <h3 className="mb-4" style={{ fontSize: 28, color: 'black' }}>Featured Products</h3>
                            {data.map((item) => (
                                <div className="col-md-2 col-sm-6" key={item.id}>
                                    <Link key={item.id} to={`/product/${item.id}`}>
                                        <div className="product-card">
                                            <img src={item.image} alt={item.title} style={{ height: 200, objectFit: "contain" }} className="product-image" />
                                            <h5 className="product-title">{item.title}</h5>
                                            <p className="product-price">{item.price}$</p>
                                            <span className="product-discount">{item.category}</span>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                        {/* <div className="row mb-5" style={{ backgroundColor: 'white', marginTop: 30, marginLeft: 15, marginRight: 15 }}>
                            <h3 className="mb-4" style={{ fontSize: 28, color: 'black' }}>Featured Products</h3>
                            <div className="col-md-3 col-sm-6">
                                <div className="product-card">
                                    <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Samsung Smartphone" className="product-image" />
                                    <h5 className="product-title">Samsung Galaxy A54 5G (Awesome Blue, 128 GB) (8 GB RAM)</h5>
                                    <span className="product-discount">Upto 37% off</span>
                                </div>
                            </div>
                            <div className="col-md-3 col-sm-6">
                                <div className="product-card">
                                    <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Gaming Laptop" className="product-image" />
                                    <h5 className="product-title">HP Pavilion Gaming Intel Core i5 11th Gen Laptop (8GB RAM/512GB
                                        SSD)
                                    </h5>
                                    <span className="product-discount">Upto 29% off</span>
                                </div>
                            </div>
                            <div className="col-md-3 col-sm-6">
                                <div className="product-card">
                                    <img src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Smart TV" className="product-image" />
                                    <h5 className="product-title">Mi 4A PRO 80 cm (32 inch) HD Ready LED Smart Android TV</h5>
                                    <span className="product-discount">Upto 40% off</span>
                                </div>
                            </div>
                            <div className="col-md-3 col-sm-6">
                                <div className="product-card">
                                    <img src="https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Headphones" className="product-image" />
                                    <h5 className="product-title">boAt Rockerz 450 Bluetooth On Ear Headphones with Mic</h5>
                                    <span className="product-discount">Upto 56% off</span>
                                </div>
                            </div>
                        </div> */}
                    </div>

                </div>
                <div className="row mb-5" style={{ backgroundColor: 'white', marginLeft: 15, marginRight: 15 }}>
                    <h3 className="mb-4" style={{ fontSize: 28, color: 'black' }}>Fashion</h3>
                    <div className="col-md-3 col-sm-6">
                        <div className="product-card">
                            <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Men's T-Shirt" className="product-image" />
                            <h5 className="product-title">Men Solid Cotton Blend Straight Kurta (Blue)</h5>
                            <span className="product-discount">Upto 69% off</span>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <div className="product-card">
                            <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Women's Jeans" className="product-image" />
                            <h5 className="product-title">Women Slim Mid Rise Dark Blue Jeans</h5>
                            <span className="product-discount">Upto 50% off</span>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <div className="product-card">
                            <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Sports Shoes" className="product-image" />
                            <h5 className="product-title">ASIAN Men's Wonder-13 Sports Running Shoes</h5>
                            <span className="product-discount">Upto 65% off</span>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <div className="product-card">
                            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Watch" className="product-image" />
                            <h5 className="product-title">Fastrack Digital Watch for Men (Black Strap)</h5>
                            <span className="product-discount">Upto 50% off</span>
                        </div>
                    </div>
                </div>
                <div className="row mb-5" style={{ backgroundColor: 'white', marginLeft: 15, marginRight: 15 }}>
                    <h3 className="mb-4" style={{ fontSize: 28, color: 'black' }}>Home &amp; Kitchen</h3>
                    <div className="col-md-3 col-sm-6">
                        <div className="product-card">
                            <img src="https://m.media-amazon.com/images/I/61Dm6YyoBeL._UF894,1000_QL80_.jpg" alt="Mixer Grinder" className="product-image" />
                            <h5 className="product-title">Bajaj Rex DLX 500 W Mixer Grinder (3 Jars, White)</h5>
                            <span className="product-discount">Upto 48% off</span>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <div className="product-card">
                            <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Pressure Cooker" className="product-image" />
                            <h5 className="product-title">Prestige Deluxe Alpha Stainless Steel Pressure Cooker, 5 Liters</h5>
                            <span className="product-discount">Upto 37% off</span>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <div className="product-card">
                            <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Bedsheet" className="product-image" />
                            <h5 className="product-title">Cotton King Size Double Bedsheet with 2 Pillow Covers</h5>
                            <span className="product-discount">Upto 67% off</span>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-6">
                        <div className="product-card">
                            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" alt="Curtains" className="product-image" />
                            <h5 className="product-title">Home Sizzler Polyester Door Curtains (Set of 2) - 7 Feet</h5>
                            <span className="product-discount">Upto 70% off</span>
                        </div>
                    </div>
                </div>
                <section className="bhaasan">
                    <div className="_2j7a4R">
                        <div className="_15e_hF">Top Stories :<Link className="_2jPK0r" to="/brands" title="Brand Directory">Brand
                            Directory</Link></div>
                        <div className="_3xGbi-"><span className="idEVeE">Most searched for on Flipkart{/* */}:</span><Link className="_2HvN4k" to="https://www.flipkart.com/big-billion-days-store?otracker=undefined_footer" title="Upcoming Big Billion Days 2025">Upcoming Big Billion Days 2025</Link><Link className="_2HvN4k" to="https://www.flipkart.com/google-pixel-10-obsidian-256-gb/p/itm06bd3add90074?otracker=undefined_footer" title="Google Pixel 10">Google Pixel 10</Link><Link className="_2HvN4k" to="https://www.flipkart.com/google-pixel-10-pro-obsidian-256-gb/p/itm112fb88d1f5a3?otracker=undefined_footer" title="Google Pixel 10 Pro">Google Pixel 10 Pro</Link><Link className="_2HvN4k" to="https://www.flipkart.com/google-pixel-10-pro-xl-obsidian-256-gb/p/itmc94b4a1845747?otracker=undefined_footer" title="Google Pixel 10 Pro XL">Google Pixel 10 Pro XL</Link><Link className="_2HvN4k" to="https://www.flipkart.com/ganesh-chaturthi-offers-store?otracker=undefined_footer" title="Ganesh Chaturthi Sale">Ganesh Chaturthi Sale</Link><Link className="_2HvN4k" to="https://www.flipkart.com/onam-offers-store?otracker=undefined_footer" title="Onam Sale">Onam Sale</Link><Link className="_2HvN4k" to="/infinix-gt-30-5g-pulse-green-128-gb/p/itm208df1e1a220e?otracker=undefined_footer" title="Infinix GT 30 5g+">Infinix GT 30 5g+</Link><Link className="_2HvN4k" to="https://www.flipkart.com/samsung-galaxy-z-flip7-5g-black-512-gb/p/itmc200512d5867d?otracker=undefined_footer" title="Samsung Galaxy Z Flip7 5G">Samsung Galaxy Z Flip7 5G</Link><Link className="_2HvN4k" to="https://www.flipkart.com/redmi-note-14-se-5g-crimson-art-128-gb/p/itm10fbd7f3a50f1?otracker=undefined_footer" title="REDMI Note 14 SE 5G">REDMI Note 14 SE 5G</Link><Link className="_2HvN4k" to="https://www.flipkart.com/nothing-phone-3-white-256-gb/p/itm0c32a18b0df8a?otracker=undefined_footer" title="Nothing Phone 3">Nothing Phone 3</Link><Link className="_2HvN4k" to="https://www.flipkart.com/vivo-x200-fe-amber-yellow-256-gb/p/itmbb40443b79937?otracker=undefined_footer" title="vivo X200 Fe">vivo X200 Fe</Link><Link className="_2HvN4k" to="https://www.flipkart.com/audio-video/speakers/home-audio/soundbars/pr?sid=0pm,0o7,2to,ynx&otracker=undefined_footer" title="Soundbars">Soundbars</Link><Link className="_2HvN4k" to="https://www.flipkart.com/audio-video/speakers/home-audio/soundbars/sony~brand/pr?sid=0pm,0o7,2to,ynx&otracker=undefined_footer" title="Sony Soundbars">Sony Soundbars</Link><Link className="_2HvN4k" to="https://www.flipkart.com/audio-video/headset/earphones/wireless-earphones/true-wireless/apple~brand/pr?sid=0pm,fcn,821,a7x,2si&otracker=undefined_footer" title="Airpods">Airpods</Link><Link className="_2HvN4k" to="https://www.flipkart.com/audio-video/speakers/home-audio/soundbars/jbl~brand/pr?sid=0pm,0o7,2to,ynx&otracker=undefined_footer" title="JBL Soundbars">JBL Soundbars</Link><Link className="_2HvN4k" to="https://www.flipkart.com/mobile-accessories/power-banks/urbn~brand/pr?sid=tyy,4mr,fu6&otracker=undefined_footer" title="Urbn Power Banks">Urbn Power Banks</Link><Link className="_2HvN4k" to="https://www.flipkart.com/audio-video/headset/earphones/wireless-earphones/true-wireless/goboult~brand/pr?sid=0pm,fcn,821,a7x,2si&otracker=undefined_footer" title="Boult Wireless Earphones">Boult Wireless Earphones</Link><Link className="_2HvN4k" to="https://www.flipkart.com/audio-video/speakers/home-audio/soundbars/bose~brand/pr?sid=0pm,0o7,2to,ynx&otracker=undefined_footer" title="Bose Soundbars">Bose Soundbars</Link><Link className="_2HvN4k" to="https://www.flipkart.com/audio-video/headset/earphones/wireless-earphones/true-wireless/oneplus~brand/pr?sid=0pm,fcn,821,a7x,2si&otracker=undefined_footer" title="Oneplus Wireless Earphones">Oneplus Wireless Earphones</Link><Link className="_2HvN4k" to="https://www.flipkart.com/vivo-x-fold5-titanium-gray-512-gb/p/itm7a261c3ce8590?otracker=undefined_footer" title="vivo X Fold 5">vivo X Fold 5</Link><Link className="_2HvN4k" to="/motorola-edge-60-5g-pantone-gibraltar-sea-256-gb/p/itmc7ab8f1263d42?otracker=undefined_footer" title="MOTOROLA Edge 60 5G">MOTOROLA Edge 60 5G</Link><Link className="_2HvN4k" to="/samsung-galaxy-s25-edge-5g-titanium-silver-256-gb/p/itm58d92f4e3af14?otracker=undefined_footer" title="SAMSUNG Galaxy S25 Edge">SAMSUNG Galaxy S25 Edge</Link><Link className="_2HvN4k" to="/motorola-razr-60/p/itmbad80b506f2c8?otracker=undefined_footer" title="MOTOROLA Razr 60">MOTOROLA Razr 60</Link><Link className="_2HvN4k" to="/cmf-nothing-phone-2-pro-5g-black-128-gb/p/itmf32457aeff519?otracker=undefined_footer" title="CMF Phone 2 Pro">CMF Phone 2 Pro</Link><Link className="_2HvN4k" to="/google-pixel-9a-obsidian-256-gb/p/itmf9d1fcfa566cf?otracker=undefined_footer" title="Google Pixel 9A">Google Pixel 9A</Link><Link className="_2HvN4k" to="/samsung-galaxy-f16-5g-glam-green-128-gb/p/itm74165546d7c6c?otracker=undefined_footer" title="SAMSUNG F16">SAMSUNG F16</Link><Link className="_2HvN4k" to="/mobile-phones-store?otracker=undefined_footer" title="Mobile">Mobile</Link><Link className="_2HvN4k" to="/poco-m7-5g/p/itmf030852464eef?otracker=undefined_footer" title="POCO M7">POCO M7</Link><Link className="_2HvN4k" to="/nothing-phone-3a-black-128-gb/p/itm49557c5a65f9c?otracker=undefined_footer" title="Nothing Phone 3a">Nothing Phone 3a</Link><Link className="_2HvN4k" to="/apple-iphone-16e-white-128-gb/p/itm7971f594b0906?otracker=undefined_footer" title="iPhone 16e">iPhone 16e</Link><Link className="_2HvN4k" to="/samsung-galaxy-s25-ultra-5g-titanium-silverblue-512-gb/p/itm2ce28bbf75993?otracker=undefined_footer" title="SAMSUNG Galaxy S25 Ultra">SAMSUNG Galaxy S25 Ultra</Link><Link className="_2HvN4k" to="/samsung-galaxy-s25-plus-5g-silver-shadow-256-gb/p/itm8d76a9b476932?otracker=undefined_footer" title="SAMSUNG Galaxy S25 Plus">SAMSUNG Galaxy S25 Plus</Link><Link className="_2HvN4k" to="/samsung-galaxy-s25-5g-icyblue-256-gb/p/itm3c1e495903acc?otracker=undefined_footer" title="SAMSUNG Galaxy S25">SAMSUNG Galaxy S25</Link><Link className="_2HvN4k" to="/apple-iphone-16-white-128-gb/p/itm7c0281cd247be?otracker=undefined_footer" title="iPhone 16">iPhone 16</Link><Link className="_2HvN4k" to="/apple-iphone-16-plus-teal-128-gb/p/itmfa939eebe8adf?otracker=undefined_footer" title="iPhone 16 Plus">iPhone 16 Plus</Link><Link className="_2HvN4k" to="/apple-iphone-16-pro-white-titanium-128-gb/p/itm50f720fdcec51?otracker=undefined_footer" title="iPhone 16 Pro">iPhone 16 Pro</Link><Link className="_2HvN4k" to="/apple-iphone-16-pro-max-black-titanium-256-gb/p/itm7e75db4f27bd5?otracker=undefined_footer" title="iPhone 16 Pro Max">iPhone 16 Pro Max</Link><Link className="_2HvN4k" to="/vivo-v50-5g-rose-red-128-gb/p/itm12bbdca230795?otracker=undefined_footer" title="vivo V50">vivo V50</Link><Link className="_2HvN4k" to="/oppo-reno13-pro-5g-graphite-grey-256-gb/p/itmd9520193f28ac?otracker=undefined_footer" title="OPPO Reno13 Pro">OPPO Reno13 Pro</Link><Link className="_2HvN4k" to="/poco-x7-5g/p/itm638304f590e26?otracker=undefined_footer" title="POCO X7">POCO
                            X7</Link><Link className="_2HvN4k" to="/realme-14-pro-5g-pearl-white-256-gb/p/itmb5105a70ea6a6?otracker=undefined_footer" title="realme 14 Pro Plus">realme 14 Pro Plus</Link><Link className="_2HvN4k" to="/redmi-note-14-pro-5g-spectre-blue-128-gb/p/itm7fa24a152cbc9?otracker=undefined_footer" title="REDMI Note 14 Pro+ 5G">REDMI Note 14 Pro+ 5G</Link><Link className="_2HvN4k" to="/oppo-find-x8-5g-space-black-512-gb/p/itm0e193d19d23ff?otracker=undefined_footer" title="OPPO Find X8">OPPO Find X8</Link><Link className="_2HvN4k" to="/exchange-store?otracker=undefined_footer" title="Flipkart Exchange">Flipkart
                                Exchange</Link><Link className="_2HvN4k" to="/reset-sell-store?otracker=undefined_footer" title="Sell Old Phone">Sell Old Phone</Link><Link className="_2HvN4k" to="/nothing-phone-2a-plus/p/itm0c99b11bfe22d?otracker=undefined_footer" title="Nothing Phone 2a Plus">Nothing Phone 2a Plus</Link><Link className="_2HvN4k" to="/cmf-nothing-phone-1-5g/p/itm9bfa0dd29dbcb?otracker=undefined_footer" title="CMF by Nothing Phone 1">CMF by Nothing Phone 1</Link><Link className="_2HvN4k" to="/infinix-note-40-pro-5g-vintage-green-256-gb/p/itma7197f5eb7e85?otracker=undefined_footer" title="Infinix Note 40 Pro 5G">Infinix Note 40 Pro 5G</Link><Link className="_2HvN4k" to="/apple-iphone-15-black-128-gb/p/itm6ac6485515ae4?otracker=undefined_footer" title="iPhone 15">iPhone 15</Link><Link className="_2HvN4k" to="/infinix-note-40-5g/p/itm72c4c7b7d8834?otracker=undefined_footer" title="Infinix Note 40 5G">Infinix Note 40 5G</Link><Link className="_2HvN4k" to="/apple-iphone-15-plus-blue-128-gb/p/itm4022c14383050?otracker=undefined_footer" title="iPhone 15 Plus">iPhone 15 Plus</Link><Link className="_2HvN4k" to="/motorola-g04s/p/itm6d82d81cfa8da?otracker=undefined_footer" title="Motorola g04s">Motorola g04s</Link><Link className="_2HvN4k" to="/vivo-x100-asteroid-black-256-gb/p/itm60fe0113c39cb?otracker=undefined_footer" title="Vivo x 100">Vivo x 100</Link><Link className="_2HvN4k" to="/oneplus-nord-ce-3-lite-5g-pastel-lime-128-gb/p/itm2cd5a4e659035?otracker=undefined_footer" title="OnePlus Nord CE 3 Lite 5G">OnePlus Nord CE 3 Lite 5G</Link><Link className="_2HvN4k" to="/samsung-galaxy-z-flip5-mint-256-gb/p/itm3038611e95123?otracker=undefined_footer" title="SAMSUNG Flip5">SAMSUNG Flip5</Link><Link className="_2HvN4k" to="/samsung-galaxy-z-fold5-phantom-black-512-gb/p/itm4d14abce6dc2f?otracker=undefined_footer" title="SAMSUNG Fold5">SAMSUNG Fold5</Link><Link className="_2HvN4k" to="/superelite-credit-card-store?otracker=undefined_footer" title="Flipkart Axis Bank Super Elite Credit card">Flipkart Axis Bank Super Elite Credit
                                    card</Link><Link className="_2HvN4k" to="/5g-mobile-phones-store?otracker=undefined_footer" title="5G Mobile Phones">5G Mobile Phones</Link><Link className="_2HvN4k" to="/motorola-edge-40-jet-black-256-gb/p/itmbe5b18bf1f229?otracker=undefined_footer" title="Moto Edge 40">Moto Edge 40</Link><Link className="_2HvN4k" to="/pages/grievance-redressal-mechanism?otracker=undefined_footer" title="Grievance Redressal">Grievance Redressal</Link><Link className="_2HvN4k" to="/helpcentre?otracker=undefined_footer" title="Help Centre">Help Centre</Link><Link className="_2HvN4k" to="/helpcentre/trackOrder/i/2?otracker=undefined_footer" title="Track Orders">Track Orders</Link><Link className="_2HvN4k" to="/helpcentre/manageOrder/i/3?otracker=undefined_footer" title="Manage Orders">Manage
                                        Orders</Link><Link className="_2HvN4k" to="/helpcentre/returnOrder/i/4?otracker=undefined_footer" title="Return Orders">Return Orders</Link><Link className="_2HvN4k" to="/the-gift-card-store?otracker=undefined_footer" title="Gift Cards Store">Gift Cards
                                            Store</Link><Link className="_2HvN4k" to="/flipkart-axis-bank-credit-card-store?otracker=undefined_footer" title="Flipkart Axis Bank Credit Card">Flipkart Axis Bank Credit Card</Link></div>
                        <div className="_3xGbi-"><Link to="/mobiles" className="idEVeE" title="Mobiles">Mobiles</Link><Link className="_2HvN4k" to="/infinix-smart-10/p/itm0bde9cee1963a?otracker=undefined_footer" title="Infinix SMART 10">Infinix SMART 10</Link><Link className="_2HvN4k" to="/oppo-reno14-pro-5g/p/itm17be6c392ab4c?otracker=undefined_footer" title="OPPO Reno 14 Pro">OPPO Reno 14 Pro</Link><Link className="_2HvN4k" to="https://www.flipkart.com/motorola-g64-5g-ambrosia-128-gb/p/itm6dfa6fef0e50a?otracker=undefined_footer" title="Motorola g64 5G">Motorola g64 5G</Link><Link className="_2HvN4k" to="/oppo-reno-12-5g-astro-silver-256-gb/p/itmaa6baddef2662?otracker=undefined_footer" title="OPPO Reno 12">OPPO Reno 12</Link><Link className="_2HvN4k" to="/motorola-edge-50-fusion/p/itm7d39b15599c7e?otracker=undefined_footer" title="Motorola Edge 50 Fusion">Motorola Edge 50 Fusion</Link><Link className="_2HvN4k" to="/redmi-12-5g-pastel-blue-128-gb/p/itm71f3d06ed5235?otracker=undefined_footer" title="REDMI 12 5G">REDMI 12 5G</Link><Link className="_2HvN4k" to="/redmi-note-13-5g-arctic-white-256-gb/p/itm82475e073eb2e?otracker=undefined_footer" title="REDMI Note 13 5G">REDMI Note 13 5G</Link><Link className="_2HvN4k" to="/realme-12-5g-navigator-beige-128-gb/p/itmaf084e49c78e2?otracker=undefined_footer" title="Realme 12+  5G">Realme 12+ 5G</Link><Link className="_2HvN4k" to="/poco-c65-matte-black-128-gb/p/itm8ea3d87aa6c0c?otracker=undefined_footer" title="POCO C65">POCO C65</Link><Link className="_2HvN4k" to="/motorola-g84-5g-marshmallow-blue-256-gb/p/itm7807a599d2202?otracker=undefined_footer" title="Motorola G84">Motorola G84</Link><Link className="_2HvN4k" to="/realme-c53-champion-gold-128-gb/p/itm5df90168ecd05?otracker=undefined_footer" title="Realme C53">Realme C53</Link><Link className="_2HvN4k" to="/infinix-smart-8-rainbow-blue-64-gb/p/itmb5696a34ad441?otracker=undefined_footer" title="Infinix Smart 8">Infinix Smart 8</Link><Link className="_2HvN4k" to="/samsung-galaxy-s23-5g-phantom-black-256-gb/p/itm347e695feffe7?otracker=undefined_footer" title="Samsung Galaxy S23 5G">Samsung Galaxy S23 5G</Link><Link className="_2HvN4k" to="/samsung-galaxy-s21-fe-5g-snapdragon-888-olive-256-gb/p/itmb3a0b1e650a0e?otracker=undefined_footer" title="Samsung Galaxy S21 FE 5G Qualcomm">Samsung Galaxy S21 FE 5G Qualcomm</Link><Link className="_2HvN4k" to="/vivo-v30-5g-peacock-green-256-gb/p/itme3a94b78a025f?otracker=undefined_footer" title="vivo V30">vivo V30</Link><Link className="_2HvN4k" to="/samsung-galaxy-s24-5g-amber-yellow-256-gb/p/itmebc700bb8d159?otracker=undefined_footer" title="Samsung Galaxy S24 5G">Samsung Galaxy S24 5G</Link><Link className="_2HvN4k" to="/samsung-galaxy-s24-5g-cobalt-violet-512-gb/p/itmdbe5ac49590db?otracker=undefined_footer" title="Samsung Galaxy S24+ 5G">Samsung Galaxy S24+ 5G</Link><Link className="_2HvN4k" to="/samsung-galaxy-s21-fe-5g-snapdragon-888-lavender-256-gb/p/itmb457a6d3826ee?pid=MOBGSXD7TV34MYXX&otracker=undefined_footer" title="SAMSUNG Galaxy S21 FE 5G">SAMSUNG Galaxy S21 FE 5G</Link><Link className="_2HvN4k" to="/infinix-hot-30i-diamond-white-64-gb/p/itm8b42a43b35895?otracker=undefined_footer" title="Infinix HOT 30i">Infinix HOT 30i</Link><Link className="_2HvN4k" to="/realme-10-pro-5g-dark-matter-128-gb/p/itm1e672d12a252e?otracker=undefined_footer" title="Realme 10 Pro 5G">Realme 10 Pro 5G</Link><Link className="_2HvN4k" to="/redmi-note-12-pro-5g-onyx-black-128-gb/p/itmbc9fd7adaa32a?otracker=undefined_footer" title="REDMI Note 12 Pro 5G">REDMI Note 12 Pro 5G</Link><Link className="_2HvN4k" to="/q/motorola-5g-phone?otracker=undefined_footer" title="Motorola 5g Phone">Motorola 5g
                            Phone</Link><Link className="_2HvN4k" to="/q/realme-5g-smartphone?otracker=undefined_footer" title="Realme 5g Smartphone">Realme 5g Smartphone</Link><Link className="_2HvN4k" to="/q/apple-5g-phone?otracker=undefined_footer" title="Apple 5g Phone">Apple 5g
                                Phone</Link><Link className="_2HvN4k" to="/q/iqoo-5g-phones?otracker=undefined_footer" title="Iqoo 5g Phones">Iqoo
                                    5g Phones</Link><Link className="_2HvN4k" to="/q/oneplus-5g-phones?otracker=undefined_footer" title="Oneplus 5g Phones">Oneplus 5g Phones</Link><Link className="_2HvN4k" to="/q/vivo-5g-phones?otracker=undefined_footer" title="Vivo 5g Phones">Vivo 5g
                                        Phones</Link><Link className="_2HvN4k" to="/q/oppo-5g-smart-phones?otracker=undefined_footer" title="Oppo 5g Smart Phones">Oppo 5g Smart Phones</Link><Link className="_2HvN4k" to="/4g-mobile-phones-store?otracker=undefined_footer" title="4G Mobile">4G Mobile</Link><Link className="_2HvN4k" to="/nokia-mobile-phones-store?otracker=undefined_footer" title="Nokia Mobile">Nokia Mobile</Link><Link className="_2HvN4k" to="/samsung-mobile-store?otracker=undefined_footer" title="Samsung Mobile">Samsung
                                            Mobile</Link><Link className="_2HvN4k" to="/oppo-mobile-phones-store?otracker=undefined_footer" title="Oppo Mobile">Oppo Mobile</Link><Link className="_2HvN4k" to="/mobiles/vivo~brand/pr?sid=tyy,4io&otracker=undefined_footer" title="Vivo Mobile">Vivo
                                                Mobile</Link><Link className="_2HvN4k" to="/mobiles/apple~brand/pr?sid=tyy,4io&otracker=undefined_footer" title="Apple Mobile">Apple Mobile</Link></div>
                        <div className="_3xGbi-"><Link to="/cameras" className="idEVeE" title="Camera">Camera</Link><Link className="_2HvN4k" to="/gopro-hero-sports-action-camera/p/itmf3s4abpfgawhc?otracker=undefined_footer" title="GoPro Action Camera">GoPro Action Camera</Link><Link className="_2HvN4k" to="/cameras/nikon~brand/pr?sid=jek,p31&otracker=undefined_footer" title="Nikon Camera">Nikon Camera</Link><Link className="_2HvN4k" to="/cameras/canon~brand/pr?sid=jek,p31&otracker=undefined_footer" title="Canon Camera">Canon Camera</Link><Link className="_2HvN4k" to="/q/sony-cameras?otracker=undefined_footer" title="Sony Camera">Sony Camera</Link><Link className="_2HvN4k" to="/q/canon-dslr-cameras?otracker=undefined_footer" title="Canon DSLR">Canon
                            DSLR</Link><Link className="_2HvN4k" to="/cameras/dslr-mirrorless/nikon~brand/pr?sid=jek,p31,trv&otracker=undefined_footer" title="Nikon DSLR">Nikon DSLR</Link></div>
                        <div className="_3xGbi-"><Link to="/brands/laptops?sid=6bo,b5g" className="idEVeE" title="Laptops">Laptops</Link><Link className="_2HvN4k" to="/avita-liber-core-i7-10th-gen-16-gb-1-tb-ssd-windows-10-home-ns14a8inr671-pag-thin-light-laptop/p/itmbe8a49652ca6f?pid=COMGQKQ7GGNFR8N4&otracker=undefined_footer" title="Asus ROG Ally">Asus ROG Ally</Link><Link className="_2HvN4k" to="/apple-2022-macbook-pro-m2-8-gb-256-gb-ssd-mac-os-monterey-mneh3hn-a/p/itmaea892f7dd66e?otracker=undefined_footer" title="MacBook Pro M2">MacBook Pro M2</Link><Link className="_2HvN4k" to="/q/premium-laptops?otracker=undefined_footer" title="Premium Laptop">Premium
                            Laptop</Link><Link className="_2HvN4k" to="asus-rog-strix-scar-16-2023-core-i9-13th-gen-32-gb-1-tb-ssd-windows-11-home-12-gb-graphics-nvidia-geforce-rtx-4080-g634jz-n4062ws-gaming-laptop/p/itma62818795454d?otracker=undefined_footer" title="ASUS ROG Strix SCAR 16 (2023) Core i9 13th Gen">ASUS ROG Strix SCAR 16 (2023) Core i9
                                13th Gen</Link><Link className="_2HvN4k" to="/asus-rog-zephyrus-m16-2023-core-i9-13th-gen-32-gb-2-tb-ssd-windows-11-home-16-gb-graphics-nvidia-geforce-rtx-4090-gu604vy-nm058ws-gaming-laptop/p/itm7ad23e5445edf?otracker=undefined_footer" title="ASUS ROG Zephyrus M16 (2023) Core i9 13th Gen">ASUS ROG Zephyrus M16 (2023) Core i9
                                    13th
                                    Gen</Link><Link className="_2HvN4k" to="/asus-zenbook-14-oled-2022-core-i5-12th-gen-16-gb-512-gb-ssd-windows-11-home-ux3402za-km531ws-thin-light-laptop/p/itm92e2e0518b654?otracker=undefined_footer" title="ASUS Zenbook 14 OLED (2022)">ASUS Zenbook 14 OLED (2022)</Link><Link className="_2HvN4k" to="/realme-book-prime-core-i5-11th-gen-16-gb-512-gb-ssd-windows-11-home-cloudpro002-thin-light-laptop/p/itm7d1b1a9d3579b?otracker=undefined_footer" title="Realme Book Prime Core i5 11th Gen">Realme Book Prime Core i5 11th Gen</Link><Link className="_2HvN4k" to="/microsoft-surface-go-pentium-gold-8-gb-128-gb-ssd-windows-10-home-s-mode-1824-2-1-laptop/p/itmfb6pyjzy9y8n4?otracker=undefined_footer" title="Microsoft Surface Go Pentium 128GB">Microsoft Surface Go Pentium 128GB</Link><Link className="_2HvN4k" to="/laptops/apple~brand/pr?sid=6bo,b5g&otracker=undefined_footer" title="Apple Laptops">Apple Laptops</Link><Link className="_2HvN4k" to="/laptops/acer~brand/pr?sid=6bo,b5g&otracker=undefined_footer" title="Acer Laptops">Acer Laptops</Link><Link className="_2HvN4k" to="/laptops/lenovo~brand/pr?sid=6bo,b5g&otracker=undefined_footer" title="Lenovo Laptops">Lenovo Laptops</Link><Link className="_2HvN4k" to="/laptops/dell~brand/pr?sid=6bo,b5g&otracker=undefined_footer" title="Dell Laptops">Dell Laptops</Link><Link className="_2HvN4k" to="/laptops/asus~brand/pr?sid=6bo,b5g&otracker=undefined_footer" title="Asus Laptops">Asus Laptops</Link><Link className="_2HvN4k" to="/laptops/hp~brand/pr?sid=6bo,b5g&otracker=undefined_footer" title="HP Laptops">HP
                                        Laptops</Link><Link className="_2HvN4k" to="/gaming-laptops-store?otracker=undefined_footer" title="Gaming Laptops">Gaming Laptops</Link><Link className="_2HvN4k" to="/laptops/~2-in-1-laptops/pr?sid=6bo,b5g&otracker=undefined_footer" title="2 in 1 Laptops">2 in 1 Laptops</Link><Link className="_2HvN4k" to="/laptops-store?otracker=undefined_footer" title="Laptops">Laptops</Link><Link className="_2HvN4k" to="/q/dell-latest-laptops-2022?otracker=undefined_footer" title="Dell latest laptops 2022">Dell latest laptops 2022</Link><Link className="_2HvN4k" to="/q/hp-latest-laptops-2022?otracker=undefined_footer" title="HP latest laptops 2022">HP
                                            latest laptops 2022</Link><Link className="_2HvN4k" to="/infinix-inbook-y1-plus-intel-core-i3-10th-gen-8-gb-256-gb-ssd-windows-11-home-xl28-thin-light-laptop/p/itm6c066be25ddde?otracker=undefined_footer" title="Infinix INBook Y1 Plus">Infinix INBook Y1 Plus</Link><Link className="_2HvN4k" to="/samsung-galaxy-book3-core-i7-13th-gen-16-gb-512-gb-ssd-windows-11-home-thin-light-laptop/p/itmf5efb3b1c35fa?otracker=undefined_footer" title="SAMSUNG Galaxy Book3">SAMSUNG Galaxy Book3</Link><Link className="_2HvN4k" to="/q/12th-gen-intel-core-laptops?otracker=undefined_footer" title="12th Gen Intel Core Laptops">12th Gen Intel Core Laptops</Link></div>
                        <div className="_3xGbi-"><Link to="/televisions" className="idEVeE" title="TVs">TVs</Link><Link className="_2HvN4k" to="/television-store?otracker=undefined_footer" title="TV">TV</Link><Link className="_2HvN4k" to="/televisions/lg~brand/pr?sid=ckf,czl&otracker=undefined_footer" title="LG TV">LG
                            TV</Link><Link className="_2HvN4k" to="/televisions/sony~brand/pr?sid=ckf,czl&otracker=undefined_footer" title="Sony TV">Sony
                                TV</Link><Link className="_2HvN4k" to="/televisions/samsung~brand/pr?sid=ckf,czl&otracker=undefined_footer" title="Samsung TV">Samsung TV</Link><Link className="_2HvN4k" to="/televisions/tcl~brand/pr?sid=ckf,czl&otracker=undefined_footer" title="TCL TV">TCL
                                    TV</Link><Link className="_2HvN4k" to="/televisions/mi~brand/pr?sid=ckf,czl&otracker=undefined_footer" title="Mi TV">Mi
                                        TV</Link><Link className="_2HvN4k" to="/televisions/panasonic~brand/pr?sid=ckf,czl&otracker=undefined_footer" title="Panasonic TV">Panasonic TV</Link><Link className="_2HvN4k" to="/televisions/oneplus~brand/pr?sid=ckf,czl&otracker=undefined_footer" title="OnePlus TVs">OnePlus TVs</Link><Link className="_2HvN4k" to="/televisions/iffalcon~brand/pr?sid=ckf,czl&otracker=undefined_footer" title="Iffalcon Tv">Iffalcon Tv</Link><Link className="_2HvN4k" to="/q/32-inches-led-tv?otracker=undefined_footer" title="32 Inch TV">32 Inch TV</Link><Link className="_2HvN4k" to="/q/40-inches-led-tv?otracker=undefined_footer" title="40 Inch TV">40
                                            Inch
                                            TV</Link><Link className="_2HvN4k" to="/q/43-inch-smart-tv?otracker=undefined_footer" title="43 Inch TV">43 Inch TV</Link><Link className="_2HvN4k" to="/q/50-inches-led-tv?otracker=undefined_footer" title="50 Inch TV">50 Inch TV</Link><Link className="_2HvN4k" to="/q/55-inches-led-tv?otracker=undefined_footer" title="55 Inch TV">55
                                                Inch
                                                TV</Link><Link className="_2HvN4k" to="/q/65-inch-led-tv?otracker=undefined_footer" title="65 Inch TV">65 Inch TV</Link><Link className="_2HvN4k" to="/q/75-inch-tv?otracker=undefined_footer" title="75 Inch TV">75 Inch TV</Link><Link className="_2HvN4k" to="/televisions/led~screen-type/pr?sid=ckf,czl&otracker=undefined_footer" title="LED TV">LED TV</Link><Link className="_2HvN4k" to="/televisions/~oled-tvs/pr?sid=ckf,czl&otracker=undefined_footer" title="OLED TV">OLED
                                                    TV</Link><Link className="_2HvN4k" to="/q/qled-tv?otracker=undefined_footer" title="QLED TV">QLED
                                                        TV</Link>
                        </div>
                        <div className="_3xGbi-"><span className="idEVeE">Large Appliances{/* */}:</span><Link className="_2HvN4k" to="/television-store?otracker=undefined_footer" title="Television">Television</Link><Link className="_2HvN4k" to="/washing-machines/pr?sid=j9e,abm,8qx&otracker=undefined_footer" title="Washing Machines">Washing Machines</Link><Link className="_2HvN4k" to="/refrigerators/pr?sid=j9e,abm,hzg&otracker=undefined_footer" title="Refrigerators">Refrigerators</Link><Link className="_2HvN4k" to="/air-conditioners/pr?sid=j9e,abm,c54&otracker=undefined_footer" title="Air Conditioners">Air Conditioners</Link><Link className="_2HvN4k" to="/coffee-makers/pr?sid=j9e,m38,wqo&otracker=undefined_footer" title="Coffee Machine">Coffee Machine</Link><Link className="_2HvN4k" to="/electric-cookers/pr?sid=j9e,m38,9m9&otracker=undefined_footer" title="Electric Cookers">Electric Cookers</Link><Link className="_2HvN4k" to="/electric-jugheatertravel-kettles/pr?sid=j9e,m38,xrv&otracker=undefined_footer" title="Electric Jug(Heater) / Travel Kettles">Electric Jug(Heater) / Travel Kettles</Link><Link className="_2HvN4k" to="/induction-cooktops/pr?sid=j9e,m38,575&otracker=undefined_footer" title="Induction Cooktops">Induction Cooktops</Link><Link className="_2HvN4k" to="/inverters/pr?sid=j9e,abm,7no&otracker=undefined_footer" title="Inverters / stabilizer">Inverters / stabilizer</Link><Link className="_2HvN4k" to="/iron/pr?sid=j9e,abm,a0u&otracker=undefined_footer" title="Irons / Iron Box">Irons
                            /
                            Iron Box</Link><Link className="_2HvN4k" to="/mixerjuicergrinders/pr?sid=j9e,m38,7ek&otracker=undefined_footer" title="Mixer Grinder Juicer">Mixer Grinder Juicer</Link><Link className="_2HvN4k" to="/wet-grinders/pr?sid=j9e,m38,htd&otracker=undefined_footer" title="Wet Grinders">Wet
                                Grinders</Link><Link className="_2HvN4k" to="/q/french-press?otracker=undefined_footer" title="French Press">French Press</Link><Link className="_2HvN4k" to="/q/coffee-frother?otracker=undefined_footer" title="Milk/Coffee Frother">Milk/Coffee
                                    Frother</Link><Link className="_2HvN4k" to="/chimney/pr?sid=j9e,m38,tgz&otracker=undefined_footer" title="Chimneys">Chimneys</Link><Link className="_2HvN4k" to="/microwave-ovens/pr?sid=j9e,m38,o49&otracker=undefined_footer" title="Microwave Ovens">Microwave Ovens</Link><Link className="_2HvN4k" to="/vacuum-cleaners/pr?sid=j9e,abm,ul2&otracker=undefined_footer" title="Vacuum Cleaners">Vacuum Cleaners</Link><Link className="_2HvN4k" to="/water-purifiers/pr?sid=j9e,abm,i45&otracker=undefined_footer" title="Water Purifier">Water Purifier</Link><Link className="_2HvN4k" to="/fans/pr?sid=j9e,abm,lbz&otracker=undefined_footer" title="Fan">Fan</Link></div>
                        <div className="_3xGbi-"><Link to="/clothing" className="idEVeE" title="Clothing">Clothing</Link><Link className="_2HvN4k" to="/sarees-store?otracker=undefined_footer" title="Sarees">Sarees</Link><Link className="_2HvN4k" to="https://www.flipkart.com/mens-jeans-store?otracker=undefined_footer" title="Men's Jeans">Men's Jeans</Link><Link className="_2HvN4k" to="/lehenga-online-at-store?otracker=undefined_footer" title="Lehenga">Lehenga</Link><Link className="_2HvN4k" to="/womens-tops/pr?sid=clo,ash,ohw,36j&otracker=undefined_footer" title="Tops">Tops</Link><Link className="_2HvN4k" to="/q/apron-for-doctors?otracker=undefined_footer" title="Apron for Doctors">Apron for
                            Doctors</Link><Link className="_2HvN4k" to="/mens-footwear/pr?sid=osp,cil&otracker=undefined_footer" title="Mens Footwear">Mens
                                Footwear</Link><Link className="_2HvN4k" to="/sunglasses/pr?sid=26x&otracker=undefined_footer" title="Sunglasses">Sunglasses</Link><Link className="_2HvN4k" to="/q/bridal-blouse?otracker=undefined_footer" title="Bridal Blouse">Bridal Blouse</Link><Link className="_2HvN4k" to="/q/half-saree-blouse-designs?otracker=undefined_footer" title="Half saree blouse designs">Half saree blouse designs</Link><Link className="_2HvN4k" to="/q/designer-blouses?otracker=undefined_footer" title="Designer blouses">Designer
                                    blouses</Link><Link className="_2HvN4k" to="/q/haldi-outfit-for-women?otracker=undefined_footer" title="Women's Haldi Dress">Women's Haldi Dress</Link><Link className="_2HvN4k" to="/q/mehndi-outfit-women?otracker=undefined_footer" title="Women's Mehndi Dress">Women's Mehndi Dress</Link><Link className="_2HvN4k" to="/q/lavender-colour-saree?otracker=undefined_footer" title="Lavender Saree">Lavender
                                        Saree</Link><Link className="_2HvN4k" to="/q/blouse-designs?otracker=undefined_footer" title="Blouse designs">Blouse designs</Link><Link className="_2HvN4k" to="/mens-shirts/pr?sid=clo,ash,axc,mmk&otracker=undefined_footer" title="Shirts">Shirts</Link><Link className="_2HvN4k" to="/q/cotton-saree-blouse-designs?otracker=undefined_footer" title="Cotton saree blouse designs">Cotton saree blouse designs</Link><Link className="_2HvN4k" to="/mens-tshirts/pr?sid=clo,ash,ank,edy&otracker=undefined_footer" title="Tshirts">Tshirts</Link><Link className="_2HvN4k" to="/womens-dresses/pr?sid=clo,odx,maj,jhy&otracker=undefined_footer" title="Dresses">Dresses</Link><Link className="_2HvN4k" to="/q/one-pieces?otracker=undefined_footer" title="One pieces">One pieces</Link><Link className="_2HvN4k" to="/q/ready-to-wear-saree?otracker=undefined_footer" title="Readymade saree">Readymade
                                            saree</Link><Link className="_2HvN4k" to="/q/groom-wedding-sherwani?otracker=undefined_footer" title="Groom wedding sherwani">Groom wedding sherwani</Link><Link className="_2HvN4k" to="/q/designer-salwar-suits?otracker=undefined_footer" title="Designer Salwar Suits">Designer
                                                Salwar Suits</Link><Link className="_2HvN4k" to="/bras/pr?sid=clo,qfl,v5v,kzg&otracker=undefined_footer" title="Bra">Bra</Link><Link className="_2HvN4k" to="/q/cotton-simple-blouse-designs?otracker=undefined_footer" title="Cotton simple blouse designs">Cotton simple blouse designs</Link><Link className="_2HvN4k" to="/q/banarasi-saree-blouse-designs?otracker=undefined_footer" title="Banarasi saree blouse designs">Banarasi saree blouse designs</Link><Link className="_2HvN4k" to="/q/stylish-blouse-astin-design?otracker=undefined_footer" title="Stylish blouse astin design">Stylish blouse astin design</Link><Link className="_2HvN4k" to="/mens-track-pants/pr?sid=clo,vua,jlk,6ql&otracker=undefined_footer" title="Track Pant">Track Pant</Link><Link className="_2HvN4k" to="/q/blouse-neck-designs?otracker=undefined_footer" title="Blouse neck designs">Blouse
                                                    neck
                                                    designs</Link><Link className="_2HvN4k" to="/q/kurta-for-men?otracker=undefined_footer" title="Mens Kurta">Mens Kurta</Link><Link className="_2HvN4k" to="/womens-dresses/party~occasion/pr?sid=clo,odx,maj,jhy&otracker=undefined_footer" title="Party Dresses">Party Dresses</Link><Link className="_2HvN4k" to="/womens-ethnic-sets/kurta-and-palazzo-set~type/pr?sid=clo,cfv,itg,tys&otracker=undefined_footer" title="Palazzo Suits">Palazzo Suits</Link><Link className="_2HvN4k" to="/womens-kurtas-kurtis/anarkali~type/pr?sid=clo,cfv,cib,rkt&otracker=undefined_footer" title="Anarkali">Anarkali</Link><Link className="_2HvN4k" to="/womens-gowns/pr?sid=clo,odx,od7,0xx&otracker=undefined_footer" title="Gowns">Gowns</Link><Link className="_2HvN4k" to="/q/cut-out-dress?otracker=undefined_footer" title="Cut out dress">Cut out dress</Link><Link className="_2HvN4k" to="/q/salwar-suit?otracker=undefined_footer" title="Salwar Suits">Salwar Suits</Link><Link className="_2HvN4k" to="/womens-kurtas-kurtis/pr?sid=clo,cfv,cib,rkt&otracker=undefined_footer" title="Kurtis">Kurtis</Link><Link className="_2HvN4k" to="/q/designer-sarees?otracker=undefined_footer" title="Designer Sarees">Designer
                                                        Sarees</Link><Link className="_2HvN4k" to="/q/leggings?otracker=undefined_footer" title="Leggings">Leggings</Link><Link className="_2HvN4k" to="/mens-shorts/pr?sid=clo,vua,e8g,kc7&otracker=undefined_footer" title="Shorts">Shorts</Link><Link className="_2HvN4k" to="/q/georgette-sarees?otracker=undefined_footer" title="Georgette Sarees">Georgette
                                                            Sarees</Link><Link className="_2HvN4k" to="/q/ethnic-wear?otracker=undefined_footer" title="Ethnic Wear">Ethnic Wear</Link><Link className="_2HvN4k" to="/q/uppada-pattu-sarees?otracker=undefined_footer" title="uppada pattu sarees">uppada
                                                                pattu sarees</Link><Link className="_2HvN4k" to="/q/blouse-back-design?otracker=undefined_footer" title="Blouse back design">Blouse back
                                                                    design</Link><Link className="_2HvN4k" to="/q/jodhpur-pants?otracker=undefined_footer" title="Jodhpur pants">Jodhpur pants</Link></div>
                        <div className="_3xGbi-"><span className="idEVeE">Footwear{/* */}:</span><Link className="_2HvN4k" to="/mens-footwear/sports-shoes/adidas~brand/pr?sid=osp,cil,1cu&otracker=undefined_footer" title="Adidas Shoes">Adidas Shoes</Link><Link className="_2HvN4k" to="/mens-footwear/reebok~brand/pr?sid=osp,cil&otracker=undefined_footer" title="Reebok Shoes">Reebok Shoes</Link><Link className="_2HvN4k" to="/mens-footwear/nike~brand/pr?sid=osp,cil&otracker=undefined_footer" title="Nike Shoes">Nike Shoes</Link><Link className="_2HvN4k" to="/mens-footwear/puma~brand/pr?sid=osp,cil&otracker=undefined_footer" title="Puma Shoes">Puma Shoes</Link><Link className="_2HvN4k" to="/mens-footwear/casual-shoes/boots~type/pr?sid=osp,cil,e1f&otracker=undefined_footer" title="Boots">Boots</Link><Link className="_2HvN4k" to="/q/bata-shoes?otracker=undefined_footer" title="Bata Shoes">Bata Shoes</Link><Link className="_2HvN4k" to="/q/crocs?otracker=undefined_footer" title="Crocs">Crocs</Link><Link className="_2HvN4k" to="/q/woodland-shoes?otracker=undefined_footer" title="Woodland Shoes">Woodland
                            Shoes</Link><Link className="_2HvN4k" to="/mens-footwear/skechers~brand/pr?sid=osp,cil&otracker=undefined_footer" title="Skechers Shoes">Skechers Shoes</Link><Link className="_2HvN4k" to="/mens-footwear/casual-shoes/sneakers~type/pr?sid=osp%2Ccil%2Ce1f&otracker=undefined_footer" title="Sneakers">Sneakers</Link><Link className="_2HvN4k" to="/womens-footwear/boots/pr?sid=osp,iko,xgp&otracker=undefined_footer" title="Womens Boots">Womens Boots</Link><Link className="_2HvN4k" to="/mens-footwear/sports-shoes/pr?sid=osp%2Ccil%2C1cu&otracker=undefined_footer" title="Sports Shoes">Sports Shoes</Link><Link className="_2HvN4k" to="/mens-footwear/casual-shoes/loafers~type/pr?sid=osp%2Ccil%2Ce1f&otracker=undefined_footer" title="Loafers">Loafers</Link><Link className="_2HvN4k" to="/mens-footwear/sandals-floaters/pr?sid=osp%2Ccil%2Ce83&otracker=undefined_footer" title="Sandals">Sandals</Link><Link className="_2HvN4k" to="/mens-footwear/sports-shoes/lotto~brand/pr?sid=osp%2Ccil%2C1cu&otracker=undefined_footer" title="Lotto Sports Shoes">Lotto Sports Shoes</Link><Link className="_2HvN4k" to="/mens-footwear/casual-shoes/pr?sid=osp,cil,e1f&otracker=undefined_footer" title="Casual Shoes">Casual Shoes</Link><Link className="_2HvN4k" to="/womens-footwear/skechers~brand/pr?sid=osp,iko&otracker=undefined_footer" title="Womens Skechers Shoes">Womens Skechers Shoes</Link><Link className="_2HvN4k" to="/mens-footwear/sports-shoes/asics~brand/pr?sid=osp%2Ccil%2C1cu&otracker=undefined_footer" title="Asics Sports Shoes">Asics Sports Shoes</Link><Link className="_2HvN4k" to="/mens-footwear/formal-shoes/pr?sid=osp,cil,ssb&otracker=undefined_footer" title="Formal Shoes">Formal Shoes</Link><Link className="_2HvN4k" to="/q/school-shoes?otracker=undefined_footer" title="School Shoes">School Shoes</Link></div>
                        <div className="_3xGbi-"><Link to="/grocery-supermart-store?marketplace=GROCERY" className="idEVeE" title="Groceries">Groceries</Link><Link className="_2HvN4k" to="/redeem-flipkart-grocery-coupon-voucher-phonepe-store?marketplace=GROCERY&otracker=undefined_footer" title="PhonePe Grocery Voucher">PhonePe Grocery Voucher</Link><Link className="_2HvN4k" to="/grocery/personal-baby-care/soaps-body-wash/hand-wash/pr?sid=73z%2Cnjl%2Csn6%2C6vr&marketplace=GROCERY&otracker=undefined_footer" title="Hand Wash">Hand Wash</Link><Link className="_2HvN4k" to="/grocery/personal-baby-care/soaps-body-wash/soaps/pr?sid=73z%2Cnjl%2Csn6%2Cr6y&marketplace=GROCERY&otracker=undefined_footer" title="Soap">Soap</Link><Link className="_2HvN4k" to="/grocery/staples/dry-fruits-nuts-seeds/cashew-nuts/pr?sid=73z%2Cbpe%2Cdtp%2Cghn&marketplace=GROCERY&otracker=undefined_footer" title="Cashew Nuts">Cashew Nuts</Link><Link className="_2HvN4k" to="/grocery/staples/ghee-oils/sunflower-oil/pr?sid=73z,bpe,4wu,4vo&marketplace=GROCERY&otracker=undefined_footer" title="Sunflower Oil">Sunflower Oil</Link><Link className="_2HvN4k" to="/grocery/dairy-eggs/eggs/pr?sid=73z%2Cesa%2Chh7&marketplace=GROCERY&otracker=undefined_footer" title="Eggs">Eggs</Link><Link className="_2HvN4k" to="/grocery/household-care/floor-other-cleaners/toilet-cleaners/pr?sid=73z,cwl,u3c,ijq&marketplace=GROCERY&otracker=undefined_footer" title="Toilet Cleaner">Toilet Cleaner</Link><Link className="_2HvN4k" to="/grocery/household-care/floor-other-cleaners/toilet-cleaners/harpic~brand/pr?sid=73z%2Ccwl%2Cu3c%2Cijq&marketplace=GROCERY&otracker=undefined_footer" title="Harpic Toilet Cleaner">Harpic Toilet Cleaner</Link><Link className="_2HvN4k" to="/grocery/personal-baby-care/soaps-body-wash/soaps/dettol~brand/pr?sid=73z,njl,sn6,r6y&marketplace=GROCERY&otracker=undefined_footer" title="Dettol Soap">Dettol Soap</Link><Link className="_2HvN4k" to="/grocery/staples/ghee-oils/mustard-oil/pr?sid=73z%2Cbpe%2C4wu%2Ctmu&marketplace=GROCERY&otracker=undefined_footer" title="Mustard Oil">Mustard Oil</Link><Link className="_2HvN4k" to="/grocery/snacks-beverages/biscuits/pr?sid=73z%2Cujs%2Ceb9&marketplace=GROCERY&otracker=undefined_footer" title="Biscuits">Biscuits</Link><Link className="_2HvN4k" to="/grocery/dairy-eggs/dairy/cheese/pr?sid=73z%2Cesa%2Cdt6%2C4ku&marketplace=GROCERY&otracker=undefined_footer" title="Cheese">Cheese</Link><Link className="_2HvN4k" to="/grocery/staples/atta-flours/wheat-atta/patanjali~brand/pr?sid=73z%2Cbpe%2C9da%2C1fd&marketplace=GROCERY&otracker=undefined_footer" title="Patanjali Atta">Patanjali Atta</Link><Link className="_2HvN4k" to="/grocery/staples/ghee-oils/sunflower-oil/fortune~brand/pr?sid=73z,bpe,4wu,4vo&marketplace=GROCERY&otracker=undefined_footer" title="Fortune Oil">Fortune Oil</Link><Link className="_2HvN4k" to="/grocery/staples/atta-flours/wheat-atta/aashirvaad~brand/pr?sid=73z%2Cbpe%2C9da%2C1fd&marketplace=GROCERY&otracker=undefined_footer" title="Aashirvaad Atta">Aashirvaad Atta</Link><Link className="_2HvN4k" to="/grocery/snacks-beverages/tea/pr?sid=73z%2Cujs%2Camr&marketplace=GROCERY&otracker=undefined_footer" title="Tea">Tea</Link></div>
                        <div className="_3xGbi-"><Link to="/" className="idEVeE" title="Best Selling on Flipkart">Best Selling on
                            Flipkart</Link><Link className="_2HvN4k" to="/headphones-store?otracker=undefined_footer" title="Headphones">Headphones</Link><Link className="_2HvN4k" to="/q/best-gas-geyser?otracker=undefined_footer" title="Best Gas Geyser">Best Gas
                                Geyser</Link><Link className="_2HvN4k" to="/q/kitchen-geyser?otracker=undefined_footer" title="Kitchen Geyser">Kitchen Geyser</Link><Link className="_2HvN4k" to="/q/nutri-blenders?otracker=undefined_footer" title="Nutri Blenders">Nutri
                                    Blenders</Link><Link className="_2HvN4k" to="/q/portable-air-cooler?otracker=undefined_footer" title="Portable Air Cooler">Portable Air Cooler</Link><Link className="_2HvN4k" to="/q/best-air-cooler?otracker=undefined_footer" title="Best Air Cooler">Best Air
                                        Cooler</Link><Link className="_2HvN4k" to="/bags-online-store?otracker=undefined_footer" title="Bags">Bags</Link><Link className="_2HvN4k" to="/q/hitachi-refrigerator-3-door?otracker=undefined_footer" title="Hitachi Refrigerator 3 Door">Hitachi Refrigerator 3 Door</Link><Link className="_2HvN4k" to="/books-store?otracker=undefined_footer" title="Books">Books</Link><Link className="_2HvN4k" to="/toys-online-store?otracker=undefined_footer" title="Toys">Toys</Link><Link className="_2HvN4k" to="/home-decor/diyas-candles-holders/candles/pr?sid=arb,mvm,p0s&otracker=undefined_footer" title="Candles">Candles</Link><Link className="_2HvN4k" to="/automotive/car-bike-accessories/helmets-riding-gear/helmets-locks/helmets/pr?sid=0hx,bwd,bgt,c0x,wnn&otracker=undefined_footer" title="Helmets">Helmets</Link><Link className="_2HvN4k" to="/home-decor/clocks/wall-clocks/pr?sid=arb,kjw,bm1&otracker=undefined_footer" title="Wall Clocks">Wall Clocks</Link><Link className="_2HvN4k" to="/baby-care/baby-food/pr?sid=kyh,arw&otracker=undefined_footer" title="Baby Food">Baby
                                            Food</Link><Link className="_2HvN4k" to="/food-nutrition/confectioneries-sweets/chocolates/pr?sid=7jv,iyp,s4n&otracker=undefined_footer" title="Chocolates">Chocolates</Link><Link className="_2HvN4k" to="/sports/cycling/cycles/pr?sid=abc,ulv,ixt&otracker=undefined_footer" title="Cycles">Cycles</Link><Link className="_2HvN4k" to="/buy-calculators-at-store?otracker=undefined_footer" title="Calculators">Calculators</Link><Link className="_2HvN4k" to="/beauty-and-grooming/makeup/lips/lipstick/pr?sid=g9b,ffi,tv5,una&otracker=undefined_footer" title="Lipsticks">Lipsticks</Link><Link className="_2HvN4k" to="/health-care/home-medical-supplies/health-monitors/pollution-masks/pr?sid=hlc%2C20m%2Cled%2Cdew&otracker=undefined_footer" title="Mask">Mask</Link><Link className="_2HvN4k" to="/laptop-accessories/ups/pr?sid=6bo%2Cai3%2Cpi1&otracker=undefined_footer" title="Vertiv UPS">Vertiv UPS</Link><Link className="_2HvN4k" to="/watches/fastrack~brand/pr?sid=r18&otracker=undefined_footer" title="Fastrack Watches">Fastrack Watches</Link><Link className="_2HvN4k" to="/bags-wallets-belts/wallets-clutches/wallets/pr?sid=reh%2Ccca%2Ch76&otracker=undefined_footer" title="Wallets">Wallets</Link><Link className="_2HvN4k" to="/earrings/pr?sid=mcr,96v,k9d&otracker=undefined_footer" title="Earrings">Earrings</Link><Link className="_2HvN4k" to="/jewellery/~gold-coins/pr?sid=mcr&otracker=undefined_footer" title="Gold Coins">Gold
                                                Coins</Link><Link className="_2HvN4k" to="/realme-pad-mini-3-gb-ram-32-rom-8-68-inch-4g-tablet-grey/p/itmdb6b41e4b36ef?otracker=undefined_footer" title="Realme Pad Mini">Realme Pad Mini</Link><Link className="_2HvN4k" to="/handbags/pr?sid=reh,ihu,m08&otracker=undefined_footer" title="Handbags">Handbags</Link><Link className="_2HvN4k" to="/conekt-sw2-smartwatch/p/itmaa5781a80aec1?otracker=undefined_footer" title="conekt SW2 Smartwatch">conekt SW2 Smartwatch</Link><Link className="_2HvN4k" to="/q/mivi-duopods-a350?otracker=undefined_footer" title="Mivi DuoPods a350">Mivi DuoPods
                                                    a350</Link><Link className="_2HvN4k" to="/q/mobile-speaker-cleaner?otracker=undefined_footer" title="Speaker Cleaner">Speaker Cleaner</Link></div>
                        <div className="_3xGbi-"><Link to="/furniture/pr?sid=wwe" className="idEVeE" title="Furniture">Furniture</Link><Link className="_2HvN4k" to="/furniture-store?otracker=undefined_footer" title="Furniture">Furniture</Link><Link className="_2HvN4k" to="/furniture/sofas/sofa-sets/pr?sid=wwe,c3z,r0c&otracker=undefined_footer" title="Sofas">Sofas</Link><Link className="_2HvN4k" to="/furniture/beds/pr?sid=wwe,7p7&otracker=undefined_footer" title="Beds">Beds</Link><Link className="_2HvN4k" to="/furniture/dining-tables-sets/pr?sid=wwe,ur9&otracker=undefined_footer" title="Dining sets">Dining sets</Link><Link className="_2HvN4k" to="/furniture/wardrobes/pr?sid=wwe,fc3&otracker=undefined_footer" title="Wardrobes">Wardrobes</Link><Link className="_2HvN4k" to="/furniture/mattresses/pr?sid=wwe,rg9&otracker=undefined_footer" title="Mattresses">Mattresses</Link><Link className="_2HvN4k" to="/furniture/tv-units-cabinets/pr?sid=wwe,243&otracker=undefined_footer" title="TV Units">TV Units</Link><Link className="_2HvN4k" to="/furniture/tables/pr?sid=wwe,ki7&otracker=undefined_footer" title="Tables">Tables</Link><Link className="_2HvN4k" to="/furniture/chairs/pr?sid=wwe,y7b&otracker=undefined_footer" title="Chairs">Chairs</Link><Link className="_2HvN4k" to="/furniture/shelves/pr?sid=wwe,vmc&otracker=undefined_footer" title="Shelves">Shelves</Link><Link className="_2HvN4k" to="/furniture/bean-bags/pr?sid=wwe,4n6&otracker=undefined_footer" title="Bean Bags">Bean
                            Bags</Link><Link className="_2HvN4k" to="/furniture/chairs/office-study-chairs/pr?sid=wwe,y7b,foc&otracker=undefined_footer" title="Office Chairs">Office Chairs</Link><Link className="_2HvN4k" to="/q/computer-tables?otracker=undefined_footer" title="Computer Table">Computer
                                Table</Link><Link className="_2HvN4k" to="/furniture/tables/office-study-table/pr?sid=wwe,ki7,l1t&otracker=undefined_footer" title="Office Tables">Office Tables</Link><Link className="_2HvN4k" to="/furniture/sofas/sofa-sets/red~primary-color/pr?sid=wwe,c3z,r0c&otracker=undefined_footer" title="Red Sofa">Red Sofa</Link><Link className="_2HvN4k" to="/furniture/beds/beds/wakefit~brand/pr?sid=wwe,7p7,4yf&otracker=undefined_footer" title="Wakefit Beds">Wakefit Beds</Link><Link className="_2HvN4k" to="/furniture/sofas/sofa-sets/white~primary-color/pr?sid=wwe,c3z,r0c&otracker=undefined_footer" title="White Sofa">White Sofa</Link><Link className="_2HvN4k" to="/furniture/mattresses/wakefit~brand/pr?sid=wwe%2Crg9&otracker=undefined_footer" title="Wakefit Mattress">Wakefit Mattress</Link><Link className="_2HvN4k" to="/furniture/sofas/sofa-sets/green~primary-color/pr?sid=wwe,c3z,r0c&otracker=undefined_footer" title="Green Sofa">Green Sofa</Link><Link className="_2HvN4k" to="/furniture/sofas/sofa-sets/black~primary-color/pr?sid=wwe,c3z,r0c&otracker=undefined_footer" title="Black Sofa">Black Sofa</Link><Link className="_2HvN4k" to="/furniture/sofas/sofa-sets/brown~primary-color/pr?sid=wwe,c3z,r0c&otracker=undefined_footer" title="Brown Sofa">Brown Sofa</Link></div>
                        <div className="_3xGbi-"><span className="idEVeE">BGMH{/* */}:</span><Link className="_2HvN4k" to="/car-accessories-at-store?otracker=undefined_footer" title="Car Accessories">Car
                            Accessories</Link><Link className="_2HvN4k" to="/bike-accessories-at-store?otracker=undefined_footer" title="Bike Accessories">Bike
                                Accessories</Link><Link className="_2HvN4k" to="/automotive-accessories/vehicle-safety-security-and-guards/vehicle-parking-security-and-navigation/car-security-cameras/pr?sid=1mt,kiq,t8u,w2o&otracker=undefined_footer" title="Car Dashcams">Car Dashcams</Link><Link className="_2HvN4k" to="/automotive-accessories/spares-tools-and-maintenance-service-parts/vehicle-battery-and-jumper/vehicle-batteries/pr?sid=1mt,m2b,dnc,8tu&otracker=undefined_footer" title="Vehicle Battery">Vehicle Battery</Link><Link className="_2HvN4k" to="/automotive-accessories/oils-and-lubricants/engine-oil/pr?sid=1mt,0mi,p2g&otracker=undefined_footer" title="Engine Oil">Engine Oil</Link><Link className="_2HvN4k" to="automotive-accessories/car-air-purifiers-and-air-fresheners/pr?sid=1mt,bpx&otracker=undefined_footer" title="Car Air Fresheners">Car Air Fresheners</Link><Link className="_2HvN4k" to="/beauty-and-grooming/hair-care-and-accessory/hair-care/shampoo/pr?sid=g9b,lcf,qqm,t36&otracker=undefined_footer" title="Shampoo">Shampoo</Link><Link className="_2HvN4k" to="/health-care/health-supplements/protein-supplement/whey-protein~type/pr?sid=hlc,etg,1rx&otracker=undefined_footer" title="Whey Protein">Whey Protein</Link><Link className="_2HvN4k" to="https://www.flipkart.com/health-care/home-medicines/general-wellness/homeopathy/pr?sid=hlc,ah4,iav,raa&otracker=undefined_footer" title="Homeopathy">Homeopathy</Link><Link className="_2HvN4k" to="/sports/cricket/pr?sid=abc,5lf&otracker=undefined_footer" title="Cricket">Cricket</Link><Link className="_2HvN4k" to="/sports/cycling/cycles/pr?sid=abc,ulv,ixt&otracker=undefined_footer" title="Cycles">Cycles</Link><Link className="_2HvN4k" to="/sports/football/footballs/pr?sid=abc,gxg,eha&otracker=undefined_footer" title="Footballs">Footballs</Link><Link className="_2HvN4k" to="/exercise-fitness/fitness-equipment/treadmills/pr?sid=qoc,amf,oyq&otracker=undefined_footer" title="Treadmills">Treadmills</Link><Link className="_2HvN4k" to="/exercise-fitness/fitness-accessories/pr?sid=qoc,acb&otracker=undefined_footer" title="Fitness Accessories">Fitness Accessories</Link><Link className="_2HvN4k" to="/q/online-guitar?otracker=undefined_footer" title="Online Guitar">Online Guitar</Link><Link className="_2HvN4k" to="/books-store?otracker=undefined_footer" title="Books Store">Books
                                    Store</Link><Link className="_2HvN4k" to="/musical-instruments-store?otracker=undefined_footer" title="Musical Instrument Store">Musical Instrument Store</Link><Link className="_2HvN4k" to="/health-care/health-supplements/energy-drinks/pr?sid=hlc,etg,2yn&otracker=undefined_footer" title="Energy Drinks">Energy Drinks</Link><Link className="_2HvN4k" to="/toys-online-store?otracker=undefined_footer" title="Toys">Toys</Link><Link className="_2HvN4k" to="/health-care/health-supplements/milk-drink-mixes/pr?sid=hlc,etg,sxm&otracker=undefined_footer" title="Milk Drink Mixes">Milk Drink Mixes</Link><Link className="_2HvN4k" to="/health-care/health-supplements/protein-supplement/pr?sid=hlc,etg,1rx&otracker=undefined_footer" title="Protein Supplements">Protein Supplements</Link></div>
                    </div>
                    <div className="jF78FJ">
                        <div className="_1o2Zk0">
                            <div>
                                <h1>Flipkart: The One-stop Shopping Destination</h1>E-commerce is revolutionizing the way we
                                all
                                shop in India. Why do you want to hop from one store to another in search of the latest
                                phone
                                when you can find it on the Internet in a single click? Not only mobiles. Flipkart houses
                                everything you can possibly imagine, from trending electronics like laptops, tablets,
                                smartphones, and mobile accessories to in-vogue fashion staples like shoes, clothing and
                                lifestyle accessories; from modern furniture like sofa sets, dining tables, and wardrobes to
                                appliances that make your life easy like washing machines, TVs, ACs, mixer grinder juicers
                                and
                                other time-saving kitchen and small appliances; from home furnishings like cushion covers,
                                mattresses and bedsheets to toys and musical instruments, we got them all covered. You name
                                it,
                                and you can stay assured about finding them all here. For those of you with erratic working
                                hours, Flipkart is your best bet. Shop in your PJs, at night or in the wee hours of the
                                morning.
                                This e-commerce never shuts down. <br /><br />What's more, with our year-round shopping
                                festivals
                                and events, our prices are irresistible. We're sure you'll find yourself picking up more
                                than
                                what you had in mind. If you are wondering why you should shop from Flipkart when there are
                                multiple options available to you, well, the below will answer your question. <br /><br />
                                <h2>Flipkart Plus</h2>A world of limitless possibilities awaits you - Flipkart Plus was
                                kickstarted as a loyalty reward programme for all its regular customers at zero subscription
                                fee. All you need is 500 supercoins to be a part of this service. For every 100 rupees spent
                                on
                                Flipkart order, Plus members earns 4 supercoins &amp; non-plus members earn 2 supercoins. Early
                                access during sales and shopping festivals, exchange offers and priority customer service
                                are
                                the top benefits to a Flipkart Plus member. In short, earn more when you shop more!
                                <br /><br />What's more, you can even use the Flipkart supercoins for a number of exciting
                                services,
                                like:<br />An annual Zomato Gold membership<br />An annual Hotstar Premium membership<br />6
                                months
                                Gaana plus subscription<br />Rupees 550 instant discount on flights on ixigo<br />Check out
                                https://www.flipkart.com/plus/all-offers for the entire list. Terms and conditions
                                apply.<br /><br />
                                <h2>No Cost EMI</h2>In an attempt to make high-end products accessible to all, our No Cost
                                EMI
                                plan enables you to shop with us under EMI, without shelling out any processing fee.
                                Applicable
                                on select mobiles, laptops, large and small appliances, furniture, electronics and watches,
                                you
                                can now shop without burning a hole in your pocket. If you've been eyeing a product for a
                                long
                                time, chances are it may be up for a no cost EMI. Take a look ASAP! Terms and conditions
                                apply.<br /><br />
                                <h2>EMI on Debit Cards</h2>Did you know debit card holders account for 79.38 crore in the
                                country, while there are only 3.14 crore credit card holders? After enabling EMI on Credit
                                Cards, in another attempt to make online shopping accessible to everyone, Flipkart
                                introduces
                                EMI on Debit Cards, empowering you to shop confidently with us without having to worry about
                                pauses in monthly cash flow. At present, we have partnered with Axis Bank, HDFC Bank, State
                                Bank
                                of India and ICICI Bank for this facility. More power to all our shoppers! Terms and
                                conditions
                                apply. <br /><br />
                                <h2>Mobile Exchange Offers</h2>Get an instant discount on the phone that you have been
                                eyeing
                                on. Exchange your old mobile for a new one after the Flipkart experts calculate the value of
                                your old phone, provided it is in a working condition without damage to the screen. If a
                                phone
                                is applicable for an exchange offer, you will see the 'Buy with Exchange' option on the
                                product
                                description of the phone. So, be smart, always opt for an exchange wherever possible. Terms
                                and
                                conditions apply. <br /><br />
                                <h2>What Can You Buy From Flipkart?</h2>
                                <h2>Mobile Phones</h2>From budget phones to state-of-the-art smartphones, we have a mobile
                                for
                                everybody out there. Whether you're looking for larger, fuller screens, power-packed
                                batteries,
                                blazing-fast processors, beautification apps, high-tech selfie cameras or just large
                                internal
                                space, we take care of all the essentials. Shop from top brands in the country like Samsung,
                                Apple, Oppo, Xiaomi, Realme, Vivo, and Honor to name a few. Rest assured, you're buying from
                                only the most reliable names in the market. What's more, with Flipkart's Complete Mobile
                                Protection Plan, you will never again find the need to run around service centres. This plan
                                entails you to a number of post-purchase solutions, starting at as low as Rupees 99 only!
                                Broken
                                screens, liquid damage to phone, hardware and software glitches, and replacements - <b>the
                                    Flipkart Complete Mobile Protection</b> covers a comprehensive range of post-purchase
                                problems, with door-to-door services. <br /><br />
                                <h2>Electronic Devices and Accessories</h2>When it comes to laptops, we are not far behind.
                                Filter among dozens of super-fast operating systems, hard disk capacity, RAM, lifestyle,
                                screen
                                size and many other criterias for personalized results in a flash. All you students out
                                there,
                                confused about what laptop to get? Our <b>Back To College Store</b> segregates laptops
                                purpose
                                wise (gaming, browsing and research, project work, entertainment, design, multitasking) with
                                recommendations from top brands and industry experts, facilitating a shopping experience
                                that is
                                quicker and simpler.<br /><br />Photography lovers, you couldn't land at a better page than
                                ours.
                                Cutting-edge DSLR cameras, ever reliable point-and-shoot cameras, millennial favourite
                                instant
                                cameras or action cameras for adventure junkies: our range of cameras is as much for
                                beginners
                                as it is for professionals. Canon, Nikon, GoPro, Sony, and Fujifilm are some big names
                                you'll
                                find in our store. Photography lovers, you couldn't land at a better page than ours.
                                Cutting-edge DSLR cameras, ever reliable point-and-shoot cameras, millennial favourite
                                instant
                                cameras or action cameras for adventure junkies: our range of cameras is as much for
                                beginners
                                as it is for professionals. Canon, Nikon, GoPro, Sony, and Fujifilm are some big names
                                you'll
                                find in our store. <br /><br />Turn your home into a theatre with a stunning surround sound
                                system.
                                Choose from our elaborate range of Sony home theatres, JBL soundbars and Philips tower
                                speakers
                                for an experience to remember.<br /><br />How about jazzing up your phone with our quirky
                                designer
                                cases and covers? Our wide-ranging mobile accessories starting from headphones, power banks,
                                memory cards, mobile chargers, to selfie sticks can prove to be ideal travel companions for
                                you
                                and your phone; never again worry about running out of charge or memory on your next
                                vacation.<br /><br />
                                <h2>Large Appliances</h2>Sleek TVs, power-saving refrigerators, rapid-cooling ACs,
                                resourceful
                                washing machines - discover everything you need to run a house under one roof. Our
                                <b>Dependable
                                    TV and Appliance Store</b> ensures zero transit damage, with a replacement guarantee if
                                anything goes wrong; delivery and installation as per your convenience and a double warranty
                                (Official Brand Warranty along with an extended Flipkart Warranty) - rest assured, value for
                                money is what is promised and delivered. Shop from market leaders in the country like
                                Samsung,
                                LG, Whirlpool, Midea, Mi, Vu, Panasonic, Godrej, Sony, Daikin, and Hitachi among many
                                others.<br /><br />For certain product categories, Customers meeting the eligibility criteria
                                will
                                have the option to buy larger quantities. To know more on the eligibility criteria and terms
                                and
                                conditions, please reach out to <Link to="mailto:Purchases.oni@flipkart.com">Purchases.oni@flipkart.com</Link>. <br /><br />
                                <h2>Small Home Appliances</h2>Find handy and practical home appliances designed to make your
                                life simpler: electric kettles, OTGs, microwave ovens, sandwich makers, hand blenders,
                                coffee
                                makers, and many more other time-saving appliances that are truly crafted for a quicker
                                lifestyle. Live life king size with these appliances at home.<br /><br />
                                <h2>Lifestyle</h2>Flipkart, <b>'India ka Fashion Capital'</b>, is your one-stop fashion
                                destination for anything and everything you need to look good. Our exhaustive range of
                                Western
                                and Indian wear, summer and winter clothing, formal and casual footwear, bridal and
                                artificial
                                jewellery, long-lasting make-up, grooming tools and accessories are sure to sweep you off
                                your
                                feet. Shop from crowd favourites like Vero Moda, Forever 21, Only, Arrow, Woodland, Nike,
                                Puma,
                                Revlon, Mac, and Sephora among dozens of other top-of-the-ladder names. From summer staple
                                maxi
                                dresses, no-nonsense cigarette pants, traditional Bandhani kurtis to street-smart biker
                                jackets,
                                you can rely on us for a wardrobe that is up to date. Explore our in-house brands like
                                Metronaut, Anmi, and Denizen, to name a few, for carefully curated designs that are the talk
                                of
                                the town. Get ready to be spoiled for choice.Festivals, office get-togethers, weddings,
                                brunches, or nightwear - Flipkart will have your back each time.<br /><br />
                                <h2>Home and Furniture</h2>Moving to a new place is never easy, especially if you're buying
                                new
                                furniture. Beds, sofa sets, dining tables, wardrobes, and TV units - it's not easy to set up
                                everything again. With the hundreds of options thrown at you, the ride could be
                                overwhelming.
                                What place is reliable, what furniture will stand the test of time? These are questions you
                                must
                                ask before you choose a store. Well, our <b>Durability Certified Furniture Store</b> has not
                                only curated a range of furniture keeping in mind the modern Indian consumer but furniture
                                that
                                comes with a lab certification, ensuring they last you for up to 10 years. Yes, all our
                                furniture has gone through 35 stability and load tests so that you receive only the
                                best-quality
                                furniture. <b>Be FurniSure</b>, always. Names to look out for are Nilkamal, Godrej Interio,
                                Urban Ladder, HomeTown, Durian and Perfect Homes. <br /><br />You may have your furniture all
                                set
                                up, but they could end up looking flat and incomplete without complementary decor. Curtains,
                                cushion covers, bed sheets, wall shelves, paintings, floor lamps - find everything that
                                turns a
                                house to an inviting home under one roof at Flipkart. <br /><br />
                                <h2>Baby and Kids</h2>Your kids deserve only the best. From bodysuits, booties, diapers to
                                strollers, if you're an expecting mother or a new mother, you will find everything you need
                                to
                                set sail on a smooth parenting journey with the help of our baby care collection. When it
                                comes
                                to safety, hygiene and comfort, you can rely on us without a second thought. Huggies,
                                Pampers,
                                MamyPoko, and Johnson &amp; Johnson: we host only the most-trusted names in the business for
                                your
                                baby.<br /><br />
                                <h2>Books, Sports and Games</h2>Work hard and no play? We don't believe in that. Get access
                                to
                                best-selling fiction and non-fiction books by your favourite authors, thrilling English and
                                Indian blockbusters, most-wanted gaming consoles, and a tempting range of fitness and sports
                                gadgets and equipment bound to inspire you to get moving. <br /><br />
                                <h2>Grocery/Supermart</h2>Launching into the grocery vertical, Flipkart introduces
                                <b>Supermart</b> that is out to bring everyday essentials close to you. From pulses, spices,
                                dairy, personal and sanitary care, breakfast essentials, health drinks, spreads, ready to
                                cook,
                                grooming to cleaning agents, we are happy to present everything you need to run a house. Now
                                buy
                                Grocery products for as low as 1 Rupee only - our <b>1 Rupee Store</b> presents new products
                                every day for a nominal price of 1 Rupee only. Terms and conditions apply.
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>

    );
};

export default Main;