import React from "react";
import './Navbar.css'
import { Outlet } from "react-router-dom";
import './Footer.css'
import { Link } from "react-router-dom";

function Layout() {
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
                <div className="k-k-menu-bar">
                    <div className="k-k-menu-container">
                        <div className="dropdown-container">
                            <a className="dropdown-toggle" href="#" aria-expanded="false">
                                Electronics
                            </a>
                            <div className="dropdown-k-k-menu">
                                <div className="navigation-container">
                                    <div className="nav-column column-1">
                                        <div className="nav-category">
                                            <div className="category-title">Mobiles</div>
                                            <ul className="category-items">
                                                <li>Mi</li>
                                                <li>Realme</li>
                                                <li>Samsung</li>
                                                <li>Infinix</li>
                                                <li>OPPO</li>
                                                <li>Apple</li>
                                                <li>Vivo</li>
                                                <li>Honor</li>
                                                <li>Asus</li>
                                                <li>Poco X2</li>
                                                <li>realme Narzo 10</li>
                                                <li>Infinix Hot 9</li>
                                                <li>IQOO 3</li>
                                                <li>iPhone SE</li>
                                                <li>Motorola razr</li>
                                                <li>realme Narzo 10A</li>
                                                <li>Motorola g8 power lite</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-2" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Mobile Accessories</div>
                                            <ul className="category-items">
                                                <li>Mobile Cases</li>
                                                <li>Headphones &amp; Headsets</li>
                                                <li>Power Banks</li>
                                                <li>Screenguards</li>
                                                <li>Memory Cards</li>
                                                <li>Smart Headphones</li>
                                                <li>Mobile Cables</li>
                                                <li>Mobile Chargers</li>
                                                <li>Mobile Holders</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Smart Wearable Tech</div>
                                            <ul className="category-items">
                                                <li>Smart Watches</li>
                                                <li>Smart Glasses (VR)</li>
                                                <li>Smart Bands</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Health Care Appliances</div>
                                            <ul className="category-items">
                                                <li>Bp Monitors</li>
                                                <li>Weighing Scale</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-3">
                                        <div className="nav-category">
                                            <div className="category-title">Laptops</div>
                                            <ul className="category-items">
                                                <li>Gaming Laptops</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Desktop PCs</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Gaming &amp; Accessories</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Computer Accessories</div>
                                            <ul className="category-items">
                                                <li>External Hard Disks</li>
                                                <li>Pendrives</li>
                                                <li>Laptop Skins &amp; Decals</li>
                                                <li>Laptop Bags</li>
                                                <li>Mouse</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Computer Peripherals</div>
                                            <ul className="category-items">
                                                <li>Printers &amp; Ink Cartridges</li>
                                                <li>Monitors</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Tablets</div>
                                            <ul className="category-items">
                                                <li>Apple iPads</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-4" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Televisions</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Speakers</div>
                                            <ul className="category-items">
                                                <li>Home Audio Speakers</li>
                                                <li>Home Theatres</li>
                                                <li>Soundbars</li>
                                                <li>Bluetooth Speakers</li>
                                                <li>DTH Set Top Box</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Smart Home Automation</div>
                                            <ul className="category-items">
                                                <li>Google Nest</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Camera</div>
                                            <ul className="category-items">
                                                <li>DSLR &amp; Mirrorless</li>
                                                <li>Compact &amp; Bridge Cameras</li>
                                                <li>Sports &amp; Action</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Camera Accessories</div>
                                            <ul className="category-items">
                                                <li>Lens</li>
                                                <li>Tripods</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Network Components</div>
                                            <ul className="category-items">
                                                <li>Routers</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-5">
                                        <div className="nav-category">
                                            <div className="category-title">Featured</div>
                                            <ul className="category-items">
                                                <li>Google Assistant Store</li>
                                                <li>Laptops on Buyback Guarantee</li>
                                                <li>Flipkart SmartBuy</li>
                                                <li>Li-Polymer Power Banks</li>
                                                <li>Sony PS4 Pro &amp; Slim</li>
                                                <li>Apple Products</li>
                                                <li>Microsoft Store</li>
                                                <li>Lenovo Phab Series</li>
                                                <li>JBL Speakers</li>
                                                <li>Smartphones On Buyback Guarantee</li>
                                                <li>Philips</li>
                                                <li>Dr. Morepen</li>
                                                <li>Complete Mobile Protection</li>
                                                <li>Mobiles No Cost EMI</li>
                                                <li>Huawei Watch Gt 2e Smart Watch</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="dropdown-container">
                            <a className="dropdown-toggle" href="#" aria-expanded="false">
                                TVs &amp; Appliances
                            </a>
                            <div className="dropdown-k-k-menu">
                                <div className="navigation-container">
                                    <div className="nav-column column-1">
                                        <div className="nav-category">
                                            <ul className="category-items">
                                                <li>Television</li>
                                                <li>New Launches</li>
                                                <li>Smart &amp; Ultra HD</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Top Brands</div>
                                            <ul className="category-items">
                                                <li>Mi</li>
                                                <li>Vu</li>
                                                <li>Thomson</li>
                                                <li>Samsung</li>
                                                <li>iFFALCON by TCL</li>
                                                <li>Nokia</li>
                                                <li>LG</li>
                                                <li>realme</li>
                                                <li>Motorola</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Shop by Screen Size</div>
                                            <ul className="category-items">
                                                <li>24 &amp; below</li>
                                                <li>28 - 32</li>
                                                <li>39 - 43</li>
                                                <li>48 - 55</li>
                                                <li>60 &amp; above</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-2" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Washing Machine</div>
                                            <ul className="category-items">
                                                <li>Fully Automatic Front Load</li>
                                                <li>Semi Automatic Top Load</li>
                                                <li>Fully Automatic Top Load</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Air Conditioners</div>
                                            <ul className="category-items">
                                                <li>Inverter AC</li>
                                                <li>Split ACs</li>
                                                <li>Window ACs</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Shop By Brand</div>
                                            <ul className="category-items">
                                                <li>LG</li>
                                                <li>Hitachi</li>
                                                <li>Carrier</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Refrigerators</div>
                                            <ul className="category-items">
                                                <li>Single Door</li>
                                                <li>Double Door</li>
                                                <li>Triple Door</li>
                                                <li>Side by Side</li>
                                                <li>Convertible</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-3">
                                        <div className="nav-category">
                                            <div className="category-title">Kitchen Appliances</div>
                                            <ul className="category-items">
                                                <li>Microwave Ovens</li>
                                                <li>Oven Toaster Grills (OTG)</li>
                                                <li>Juicer/Mixer/Grinder</li>
                                                <li>Electric Kettle</li>
                                                <li>Induction Cooktops</li>
                                                <li>Chimneys</li>
                                                <li>Hand Blenders</li>
                                                <li>Sandwich Makers</li>
                                                <li>Pop Up Toasters</li>
                                                <li>Electric Cookers</li>
                                                <li>Wet Grinders</li>
                                                <li>Food Processors</li>
                                                <li>Coffee Makers</li>
                                                <li>Dishwashers</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Healthy Living Appliances</div>
                                        </div>
                                    </div>
                                    <div className="nav-column column-4" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Small Home Appliances</div>
                                            <ul className="category-items">
                                                <li>Irons</li>
                                                <li>Water Purifiers</li>
                                                <li>Fans</li>
                                                <li>Air Coolers</li>
                                                <li>Inverters</li>
                                                <li>Vacuum Cleaners</li>
                                                <li>Sewing Machines</li>
                                                <li>Voltage Stabilizers</li>
                                                <li>Water Geysers</li>
                                                <li>Immersion Rods</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Top Brands</div>
                                            <ul className="category-items">
                                                <li>Livpure</li>
                                                <li>Philips</li>
                                                <li>Bajaj</li>
                                                <li>IFB</li>
                                                <li>Eureka Forbes</li>
                                                <li>Kaff</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-5">
                                        <div className="nav-category">
                                            <div className="category-title">Buying Guides</div>
                                            <ul className="category-items">
                                                <li>Televisions</li>
                                                <li>Washing Machines</li>
                                                <li>Refrigerators</li>
                                                <li>Air Conditioners</li>
                                                <li>Water Purifiers</li>
                                                <li>Air Purifiers</li>
                                                <li>Chimneys</li>
                                                <li>Water Geysers</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">New Launches</div>
                                            <ul className="category-items">
                                                <li>Coocaa Smart TVs</li>
                                                <li>Nokia (55) 4K Android TV</li>
                                                <li>Mi (32) 4A Pro Android TV</li>
                                                <li>MarQ (43) FHD Smart TV</li>
                                                <li>LG Refrigerators</li>
                                                <li>Thomson (40) 4K Smart TV</li>
                                                <li>Whirlpool Refrigerators</li>
                                                <li>Kodak (22) | (32) LED TVs</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="dropdown-container">
                            <a className="dropdown-toggle" href="#" aria-expanded="false">
                                Men
                            </a>
                            <div className="dropdown-k-k-menu">
                                <div className="navigation-container">
                                    <div className="nav-column column-1">
                                        <div className="nav-category">
                                            <div className="category-title">Footwear</div>
                                            <ul className="category-items">
                                                <li>Sports Shoes</li>
                                                <li>Casual Shoes</li>
                                                <li>Formal Shoes</li>
                                                <li>Sandals &amp; Floaters</li>
                                                <li>Flip-Flops</li>
                                                <li>Loafers</li>
                                                <li>Boots</li>
                                                <li>Running Shoes</li>
                                                <li>Sneakers</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Men's Grooming</div>
                                            <ul className="category-items">
                                                <li>Deodorants</li>
                                                <li>Perfumes</li>
                                                <li>Beard Care &amp; Grooming</li>
                                                <li>Shaving &amp; Aftershave</li>
                                                <li>Sexual Wellness</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-2" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Clothing</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Top wear</div>
                                            <ul className="category-items">
                                                <li>T-Shirts</li>
                                                <li>Formal Shirts</li>
                                                <li>Casual Shirts</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Bottom wear</div>
                                            <ul className="category-items">
                                                <li>Jeans</li>
                                                <li>Casual Trousers</li>
                                                <li>Formal Trousers</li>
                                                <li>Track Pants</li>
                                                <li>Shorts</li>
                                                <li>Cargos</li>
                                                <li>Three Fourths</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Suits, Blazers &amp; Waistcoats</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Ties, Socks, Caps &amp; More</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Fabrics</div>
                                        </div>
                                    </div>
                                    <div className="nav-column column-3">
                                        <div className="nav-category">
                                            <div className="category-title">Winter Wear</div>
                                            <ul className="category-items">
                                                <li>Sweatshirts</li>
                                                <li>Jackets</li>
                                                <li>Sweater</li>
                                                <li>Tracksuits</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Ethnic wear</div>
                                            <ul className="category-items">
                                                <li>Kurta</li>
                                                <li>Ethnic Sets</li>
                                                <li>Sherwanis</li>
                                                <li>Ethnic Pyjama</li>
                                                <li>Dhoti</li>
                                                <li>Lungi</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Innerwear &amp; Loungewear</div>
                                            <ul className="category-items">
                                                <li>Briefs &amp; Trunks</li>
                                                <li>Vests</li>
                                                <li>Boxers</li>
                                                <li>Pyjamas and Lounge Pants</li>
                                                <li>Thermals</li>
                                                <li>Night Suits</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Raincoats &amp; Windcheaters</div>
                                        </div>
                                    </div>
                                    <div className="nav-column column-4" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Watches</div>
                                            <ul className="category-items">
                                                <li>Fastrack</li>
                                                <li>Casio</li>
                                                <li>Titan</li>
                                                <li>Fossil</li>
                                                <li>Sonata</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Accessories</div>
                                            <ul className="category-items">
                                                <li>Backpacks</li>
                                                <li>Wallets</li>
                                                <li>Belts</li>
                                                <li>Sunglasses</li>
                                                <li>Luggage &amp; Travel</li>
                                                <li>Frames</li>
                                                <li>Jewellery</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Sports &amp; Fitness Store</div>
                                        </div>
                                    </div>
                                    <div className="nav-column column-5">
                                        <div className="nav-category">
                                            <div className="category-title">Featured</div>
                                            <ul className="category-items">
                                                <li>Watches Store</li>
                                                <li>Footwear Club</li>
                                                <li>Bags &amp; Wallet</li>
                                                <li>T-Shirt Store</li>
                                                <li>Adidas</li>
                                                <li>Beardo</li>
                                                <li>Reebok</li>
                                                <li>Skechers</li>
                                                <li>Nike</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="dropdown-container">
                            <a className="dropdown-toggle" href="#" aria-expanded="false">
                                Women
                            </a>
                            <div className="dropdown-k-k-menu">
                                <div className="navigation-container">
                                    <div className="nav-column column-1">
                                        <div className="nav-category">
                                            <div className="category-title">Clothing</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Women Western &amp; Maternity Wear</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Topwear</div>
                                            <ul className="category-items">
                                                <li>Dresses</li>
                                                <li>Jeans</li>
                                                <li>Shorts</li>
                                                <li>Skirts</li>
                                                <li>Jeggings &amp; Tights</li>
                                                <li>Trousers &amp; Capris</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Lingerie &amp; Sleepwear</div>
                                            <ul className="category-items">
                                                <li>Bras</li>
                                                <li>Panties</li>
                                                <li>Lingerie Sets</li>
                                                <li>Night Dresses &amp; Nighties</li>
                                                <li>Shapewear</li>
                                                <li>Camisoles &amp; Slips</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Swim &amp; Beachwear</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Party Dresses</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Sports Wear</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Winter Wear</div>
                                        </div>
                                    </div>
                                    <div className="nav-column column-2" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Ethnic Wear</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Sarees</div>
                                            <ul className="category-items">
                                                <li>Kurtas &amp; Kurtis</li>
                                                <li>Dress Material</li>
                                                <li>Lehenga Choli</li>
                                                <li>Blouse</li>
                                                <li>Kurta Sets &amp; Salwar Suits</li>
                                                <li>Gowns</li>
                                                <li>Dupattas</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Ethnic Bottoms</div>
                                            <ul className="category-items">
                                                <li>Leggings &amp; Churidars</li>
                                                <li>Palazzos</li>
                                                <li>Shararas</li>
                                                <li>Salwars &amp; Patiala</li>
                                                <li>Dhoti Pants</li>
                                                <li>Ethnic Trousers</li>
                                                <li>Saree Shapewear &amp; Petticoats</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-3">
                                        <div className="nav-category">
                                            <div className="category-title">Footwear</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Sandals</div>
                                            <ul className="category-items">
                                                <li>Flats</li>
                                                <li>Heels</li>
                                                <li>Wedges</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Shoes</div>
                                            <ul className="category-items">
                                                <li>Sports Shoes</li>
                                                <li>Casual Shoes</li>
                                                <li>Boots</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Ballerinas</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Slippers &amp; Flip- Flop's</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Watches</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Smart Watches</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Personal Care Appliances</div>
                                            <ul className="category-items">
                                                <li>Hair Straightners</li>
                                                <li>Hair Dryers</li>
                                                <li>Epilators</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-4" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Beauty &amp; Grooming</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Make Up</div>
                                            <ul className="category-items">
                                                <li>Skin Care</li>
                                                <li>Hair Care</li>
                                                <li>Bath &amp; Spa</li>
                                                <li>Deodorants &amp; Perfumes</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Jewellery</div>
                                            <ul className="category-items">
                                                <li>Artificial Jewellery</li>
                                                <li>Silver Jewellery</li>
                                                <li>Precious Jewellery</li>
                                                <li>Coins and Bars</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Accessories</div>
                                            <ul className="category-items">
                                                <li>Handbags</li>
                                                <li>Shoulder Bags</li>
                                                <li>Totes</li>
                                                <li>Sling bags</li>
                                                <li>Clutches</li>
                                                <li>Wallets &amp; Belts</li>
                                                <li>Luggage &amp; Travel</li>
                                                <li>Sunglasses</li>
                                                <li>Frames</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-5">
                                        <div className="nav-category">
                                            <div className="category-title">Featured</div>
                                            <ul className="category-items">
                                                <li>Forever 21</li>
                                                <li>Accessorize</li>
                                                <li>W</li>
                                                <li>Pantaloons</li>
                                                <li>Chemistry</li>
                                                <li>Lakme</li>
                                                <li>Nivea</li>
                                                <li>Catwalk</li>
                                                <li>Titan-Raga</li>
                                                <li>Fastrack</li>
                                                <li>Divastri</li>
                                                <li>Rare Roots</li>
                                                <li>Anmi</li>
                                                <li>Coins &amp; Bars</li>
                                                <li>Crocs</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Trending today!</div>
                                            <ul className="category-items">
                                                <li>Ruffles &amp; Frills</li>
                                                <li>Pastel Kurtas &amp; Kurtis</li>
                                                <li>Designer Net Sarees</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="dropdown-container">
                            <a className="dropdown-toggle" href="#" aria-expanded="false">
                                Baby &amp; Kids
                            </a>
                            <div className="dropdown-k-k-menu">
                                <div className="navigation-container">
                                    <div className="nav-column column-1">
                                        <div className="nav-category">
                                            <div className="category-title">Kids Clothing</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Boys' Clothing</div>
                                            <ul className="category-items">
                                                <li>T-Shirts</li>
                                                <li>Ethnic Wear</li>
                                                <li>Shorts</li>
                                                <li>Shirts</li>
                                                <li>Innerwear</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Girls' Clothing</div>
                                            <ul className="category-items">
                                                <li>Dresses &amp; Skirts</li>
                                                <li>Ethnic Wear</li>
                                                <li>T-shirts &amp; Tops</li>
                                                <li>Innerwear</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Baby Boys' Clothing</div>
                                            <ul className="category-items">
                                                <li>Combos Sets</li>
                                                <li>T-Shirts</li>
                                                <li>Innerwear</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Baby Girls' Clothing</div>
                                            <ul className="category-items">
                                                <li>Combos Sets</li>
                                                <li>Dresses &amp; Gowns</li>
                                                <li>Innerwear</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-2" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Kids' Footwear</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Boys' Footwear</div>
                                            <ul className="category-items">
                                                <li>Sandals</li>
                                                <li>Sport Shoes</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Girls' Footwear</div>
                                            <ul className="category-items">
                                                <li>Flats &amp; Bellies</li>
                                                <li>Sport Shoes</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Infant Footwear</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Character Shoes</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Kids' Watches</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Kids' Sunglasses</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Kids' Winter Wear</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Boys' Winter Wear</div>
                                            <ul className="category-items">
                                                <li>Boys' Sweatshirts</li>
                                                <li>Boys' Jacket</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Girls' Winter Wear</div>
                                            <ul className="category-items">
                                                <li>Girls' Sweatshirts</li>
                                                <li>Girls' Jackets</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Infant Winter Wear</div>
                                            <ul className="category-items">
                                                <li>Thermals</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-3">
                                        <div className="nav-category">
                                            <div className="category-title">Toys</div>
                                            <ul className="category-items">
                                                <li>Remote Control Toys</li>
                                                <li>Educational Toys</li>
                                                <li>Soft Toys</li>
                                                <li>Cars &amp; Die-cast Vehicles</li>
                                                <li>Outdoor Toys</li>
                                                <li>Action Figures</li>
                                                <li>Board Games</li>
                                                <li>Musical Toys</li>
                                                <li>Dolls &amp; Doll Houses</li>
                                                <li>Puzzles</li>
                                                <li>S.T.E.M Toys</li>
                                                <li>Helicopter &amp; Drones</li>
                                                <li>Toy Guns</li>
                                                <li>Party Supplies</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">School Supplies</div>
                                            <ul className="category-items">
                                                <li>School Bags</li>
                                                <li>School Combo Sets</li>
                                                <li>Lunch Box</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-4" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Baby Care</div>
                                            <ul className="category-items">
                                                <li>Diapers</li>
                                                <li>Wipes</li>
                                                <li>Diapering &amp; Potty Training</li>
                                                <li>Baby Bath, Hair &amp; Skin Care</li>
                                                <li>Baby Grooming</li>
                                                <li>Baby Bathing Accessories</li>
                                                <li>Baby Gift Sets &amp; Combo</li>
                                                <li>Baby Oral Care</li>
                                                <li>Nursing &amp; Breast Feeding</li>
                                                <li>Baby Food</li>
                                                <li>Baby Feeding Bottle &amp; Accessories</li>
                                                <li>Baby Feeding Utensils &amp; Accessories</li>
                                                <li>Baby Bedding</li>
                                                <li>Baby Gear</li>
                                                <li>Baby Medical &amp; Health Care</li>
                                                <li>Baby Proofing &amp; Safety</li>
                                                <li>Baby Cleaners &amp; Detergents</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-5">
                                        <div className="nav-category">
                                            <div className="category-title">Featured brands</div>
                                            <ul className="category-items">
                                                <li>Miss &amp; Chief</li>
                                                <li>Barbie</li>
                                                <li>Disney</li>
                                                <li>United Colors of Benetton</li>
                                                <li>The Children's Place</li>
                                                <li>US Polo</li>
                                                <li>Flying Machine</li>
                                                <li>Crocs</li>
                                                <li>Puma</li>
                                                <li>Funskool</li>
                                                <li>Lego</li>
                                                <li>Luvlap</li>
                                                <li>Mamy Poko</li>
                                                <li>Mee Mee</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="dropdown-container">
                            <a className="dropdown-toggle" href="#" aria-expanded="false">
                                Home &amp; Furniture
                            </a>
                            <div className="dropdown-k-k-menu">
                                <div className="navigation-container">
                                    <div className="nav-column column-1">
                                        <div className="nav-category">
                                            <div className="category-title">Kitchen, Cookware &amp; Serveware</div>
                                            <ul className="category-items">
                                                <li>Pans</li>
                                                <li>Tawas</li>
                                                <li>Pressure Cookers</li>
                                                <li>Kitchen tools</li>
                                                <li>Gas Stoves</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Tableware &amp; Dinnerware</div>
                                            <ul className="category-items">
                                                <li>Coffee Mugs</li>
                                                <li>Dinner Set</li>
                                                <li>Barware</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Kitchen Storage</div>
                                            <ul className="category-items">
                                                <li>Water Bottles</li>
                                                <li>Lunch Boxes</li>
                                                <li>Flasks</li>
                                                <li>Casseroles</li>
                                                <li>Kitchen Containers</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Cleaning Supplies</div>
                                        </div>
                                    </div>
                                    <div className="nav-column column-2" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Furniture Top Offers</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Bed Room Furniture</div>
                                            <ul className="category-items">
                                                <li>Beds</li>
                                                <li>Mattresses</li>
                                                <li>Wardrobes</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Living Room Furniture</div>
                                            <ul className="category-items">
                                                <li>Sofa</li>
                                                <li>Sofa Beds</li>
                                                <li>TV Units</li>
                                                <li>Dining Tables &amp; Chairs</li>
                                                <li>Coffee Tables</li>
                                                <li>Shoe Racks</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Office &amp; Study Furniture</div>
                                            <ul className="category-items">
                                                <li>Kids Room Furniture</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">DIY Furniture</div>
                                            <ul className="category-items">
                                                <li>Bean Bags</li>
                                                <li>Collapsible Wardrobes</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-3">
                                        <div className="nav-category">
                                            <div className="category-title">Furnishing</div>
                                            <ul className="category-items">
                                                <li>Bedsheets</li>
                                                <li>Curtains</li>
                                                <li>Cushions &amp; Pillows</li>
                                                <li>Blankets</li>
                                                <li>Bath Towels</li>
                                                <li>Kitchen &amp; Table Linen</li>
                                                <li>Floor Coverings</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Smart Home Automation</div>
                                            <ul className="category-items">
                                                <li>Smart Security System</li>
                                                <li>Smart Door Locks</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Home Improvement</div>
                                            <ul className="category-items">
                                                <li>Tools &amp; Measuring Equipments</li>
                                                <li>Home Utilities &amp; Organizers</li>
                                                <li>Lawn &amp; Gardening</li>
                                                <li>Bathroom &amp; Kitchen Fittings</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-4" style={{ backgroundColor: 'rgba(243, 239, 239, 0.644)', paddingLeft: 20 }}>
                                        <div className="nav-category">
                                            <div className="category-title">Home Decor</div>
                                            <ul className="category-items">
                                                <li>Paintings</li>
                                                <li>Clocks</li>
                                                <li>Wall Shelves</li>
                                                <li>Stickers</li>
                                                <li>Showpieces &amp; Figurines</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Home Lighting</div>
                                            <ul className="category-items">
                                                <li>Bulbs</li>
                                                <li>Wall Lamp</li>
                                                <li>Table Lamp</li>
                                                <li>Ceiling Lamp</li>
                                                <li>Emergency Lights</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Festive Decor &amp; Gifts</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Pet Supplies</div>
                                            <ul className="category-items">
                                                <li>Dogs</li>
                                                <li>Cats</li>
                                                <li>Fish &amp; Aquatics</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="nav-column column-5">
                                        <div className="nav-category">
                                            <div className="category-title">Durability Certified Furniture</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Featured</div>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Christmas Store</div>
                                            <ul className="category-items">
                                                <li>Mugs Store</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Gardening Store</div>
                                            <ul className="category-items">
                                                <li>Stainless Steel Store</li>
                                                <li>Milton</li>
                                                <li>Bombay Dyeing</li>
                                                <li>@home</li>
                                                <li>HomeTown</li>
                                                <li>Ajanta</li>
                                                <li>Spaces by Welspun</li>
                                                <li>Prestige</li>
                                            </ul>
                                        </div>
                                        <div className="nav-category">
                                            <div className="category-title">Perfect Home Store</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <a href="#" className="k-k-menu-item">
                            Sports, Books &amp; More
                        </a>
                        <a href="#" className="k-k-menu-item">Flights</a>
                        <a href="#" className="k-k-menu-item offer-zone">Offer Zone</a>
                    </div>
                </div>
            </div>

            <Outlet />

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
export default Layout