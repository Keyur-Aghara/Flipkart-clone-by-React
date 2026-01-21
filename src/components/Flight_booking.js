import React from "react";
import './Flight_booking.css'
import { Link } from "react-router-dom";
function Flight_booking() {
    return (
        <>
            <nav className="navbar">
                <div className="navbar-left">
                    <div className="flipkart-section">
                        <a href="#" className="logo">Flipkart</a>
                        <div className="explore-plus">
                            <span>Explore</span>
                            <span className="plus-icon">Plus</span>
                        </div>
                    </div>
                </div>
                <h2 style={{ color: 'white' }}>&gt;</h2>
                <div className="travel-section" style={{ width: 800 }}>
                    <a href="#" className="travel-link">Travel</a>
                </div>
                <div className="navbar-right">
                    <div className="dropdown-container">
                        <div className="dropdown">
                            <a className="dropdown-toggle" href="#" data-bs-toggle="dropdown" aria-expanded="false" style={{ color: 'blue', textDecoration: 'none', marginRight: 40, backgroundColor: 'white', padding: 5, paddingLeft: 25, paddingRight: 25 }}>Login</a>
                            <ul className="dropdown-menu">
                                <li><a className="dropdown-item" href="#" style={{ color: 'black' }}>New Customer ?<span style={{ color: 'black' }}>Sign
                                    up</span></a></li>
                                <li>
                                    <hr className="dropdown-divider" />
                                </li>
                                <li><a className="dropdown-item" href="#" style={{ color: 'black' }}>&nbsp; My Profile</a></li>
                                <li><a className="dropdown-item" href="#" style={{ color: 'black' }}><i className="fa-solid fa-plus" />
                                    &nbsp; Flipkart Plus Zone</a></li>
                                <li><a className="dropdown-item" href="#" style={{ color: 'black' }}><i className="fa-solid fa-box-open" />
                                    &nbsp; Orders</a></li>
                                <li><a className="dropdown-item" href="#" style={{ color: 'black' }}><i className="fa-solid fa-heart" />
                                    &nbsp; Wishlists</a></li>
                                <li><a className="dropdown-item" href="#" style={{ color: 'black' }}><i className="fa-solid fa-gift" />
                                    &nbsp; Rewards</a></li>
                                <li><a className="dropdown-item" href="#" style={{ color: 'black' }}><i className="fa-solid fa-credit-card" /> &nbsp; Gift Cards</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="more-section dropdown-container">
                        <div className="dropdown">
                            <a className="dropdown-toggle" href="#" data-bs-toggle="dropdown" aria-expanded="false" style={{ color: 'white', textDecoration: 'none', marginRight: 10 }}>More</a>
                            <ul className="dropdown-menu">
                                <li>
                                    <a className="dropdown-item" href="#">Notification preference</a>
                                </li>
                                <li>
                                    <hr className="dropdown-divider" />
                                </li>
                                <li>
                                    <a className="dropdown-item" href="#">Became a seller</a>
                                </li>
                                <li>
                                    <hr className="dropdown-divider" />
                                </li>
                                <li>
                                    <a className="dropdown-item" href="#">24x7 customer care</a>
                                </li>
                                <li>
                                    <hr className="dropdown-divider" />
                                </li>
                                <li>
                                    <a className="dropdown-item" href="#">Advertise</a>
                                </li>
                                <li>
                                    <hr className="dropdown-divider" />
                                </li>
                                <li>
                                    <a className="dropdown-item" href="#">Download app</a>
                                </li>
                            </ul>
                        </div>
                        <span className="dropdown-arrow" />
                    </div>
                </div>
            </nav>
            <div className="travel-hero">
                <h1 className="travel-title">Get. Set. Travel.</h1>
                <div className="booking-form-container">
                    <div className="trip-options">
                        <label><input type="radio" name="trip" defaultValue="oneway" defaultChecked /> One Way</label>
                        <label><input type="radio" name="trip" defaultValue="roundtrip" /> Round Trip</label>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">From</label>
                            <input type="text" className="form-control" placeholder="Any worldwide city or airport" />
                        </div>
                        <div className="swap-icon">⇄</div>
                        <div className="form-group">
                            <label className="form-label">To</label>
                            <input type="text" className="form-control" placeholder="Any worldwide city or airport" />
                        </div>
                        <div className="form-group small">
                            <label className="form-label">Depart On</label>
                            <input type="text" className="form-control" defaultValue="6 Sep, Sat" readOnly />
                        </div>
                        <div className="form-group small">
                            <label className="form-label">Return On</label>
                            <input type="text" className="form-control" placeholder="Return date" />
                        </div>
                        <div className="form-group small">
                            <label className="form-label">Travellers | Class</label>
                            <input type="text" className="form-control" defaultValue="1 Traveller | Economy" readOnly />
                        </div>
                        <button className="search-btn">
                            <i className="fas fa-search" /> SEARCH
                        </button>
                    </div>
                </div>
            </div>
            <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel" style={{ marginTop: 50 }}>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img className="xTaogf" src="https://rukminim2.flixcart.com/fk-p-flap/2000/2000/image/688c742372ba94e8.jpg?q=100" alt="dbw" />
                    </div>
                    <div className="carousel-item">
                        <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/2000/2000/image/4f413cf95a8f0669.jpg?q=100" alt="qa" />
                    </div>
                    <div className="carousel-item">
                        <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/2000/2000/image/9f2161a6f2d0cf87.jpg?q=100" alt="FKINT" />
                    </div>
                    <div className="carousel-item">
                        <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/2000/2000/image/74faf923d76a9bda.jpg?q=100" alt="xcs" />
                    </div>
                    <div className="carousel-item">
                        <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/2000/2000/image/d7894c08184288c8.jpg?q=100" alt="nxw" />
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
            <br />
            <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/1000/1000/image/daf25c79fd3f2cb1.jpeg?q=100" alt="wdbw" style={{ width: 1495, marginLeft: 10 }} />
            <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/1500/1500/image/314d78512857f86d.png?q=100" alt="usps" />
            <div id="carouselExampleAutoplaying2" className="carousel slide" data-bs-ride="carousel" style={{ marginTop: 50 }}>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img className="xTaogf" src="https://rukminim2.flixcart.com/fk-p-flap/2000/2000/image/f43d237ddb5e4a68.png?q=100" alt="5x" />
                    </div>
                    <div className="carousel-item">
                        <img className="xTaogf" src="https://rukminim2.flixcart.com/fk-p-flap/2000/2000/image/d4f1a2fe94b9c6f8.png?q=100" alt="sc" />
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying2" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true" />
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying2" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true" />
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
            <div className="img-1">
                <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/500/500/image/1d9cd2285f4108e2.jpg?q=100" alt="G" />
                <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/500/500/image/de221519489bb3b5.jpg?q=100" alt="FKDOM" />
                <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/500/500/image/f5e49d1f18e0b545.jpg?q=100" alt="D" />
            </div>
            <img className="xTaogf" src="https://rukminim2.flixcart.com/fk-p-flap/1500/1500/image/2907a15cfca67bb8.png?q=100" alt="Travel-CLP-DT-BankOffer-1" />
            <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/1500/1500/image/10256a9f3d5d1c9a.png?q=100" alt="header" />
            <img className="xTaogf _3iTqAS" src="https://rukminim2.flixcart.com/fk-p-flap/1500/1500/image/5073f0a0570f79a3.png?q=100" alt="header" />
            <div className="bhasan-1">
                <p>Thanks to online portals, you don’t have to depend on travel agents or anyone else to make flight bookings.
                    You can use your laptop or mobile phone to go through all the available flights, hotels, resorts, and more
                    to make all your <b>flight ticket bookings</b>. Most of these portals offer many festive flight offers that
                    will
                    help you book international and domestic flights at great prices. This way, you can stay within your budget.
                    Once you take care of your travel arrangements, you can also look through all the accommodation options
                    available. Make sure that you go through all the reviews of the various properties listed online so that you
                    can have a pleasant stay. Without doing enough research, you may end up paying a lot of money for a place
                    that doesn’t suit your needs. So, while looking at the best flight offers online, you can also go through
                    numerous blogs and articles about the best places to stay at your destination. This will help you find
                    romantic, adventurous, or chilled-out properties. Once all your arrangements are done, you can plan your
                    itinerary, pack your bags, and countdown the days until your much-awaited getaway. The information you are
                    reading has been last updated on 05-Sep-25.</p>
            </div>
            <div className="bhasan-2">
                <p>If seeing the world is on your bucket list, then you can start your journey by booking flight tickets online.
                    Here are a few FAQs that can help you clear any possible doubt you might have about booking flight tickets
                    online with Flipkart:</p>
                <p><strong>Q</strong>. Why should I book flight tickets online?</p>
                <p><strong>Ans:</strong> Online air ticket booking has many benefits. You can compare the airfares offered by
                    different airlines and of different dates with just a few clicks. You can also check in-flight facilities,
                    flight details, and cancellation policies for each flight. You also get multiple payment options to choose
                    and pay as you wish.</p>
                <p><strong>Q</strong>. Why should I book flights from Flipkart Flights?</p>
                <p><strong>Ans:</strong> Booking through Flipkart Flights is an easy process and requires just a few clicks.
                    Flipkart also offers cheap flights at great discounts using coupon codes, such as NEW12 and FLY600. There
                    are also instant EMI options as well as offers on credit/debit card payments to make your flight booking
                    budget-friendly and hassle-free.&nbsp;</p>
                <p dir="ltr"><strong>Q.</strong> How can I book flight tickets online?</p>
                <p><strong>Ans:</strong> With a few clicks and in a few seconds, you can book domestic and/or international
                    flight tickets online. Just select the route, date of travel, number of travellers, and class, then click on
                    the search button. Then, select your flight, click on the book option, add travellers' details, add coupon
                    code to avail discounts, and checkout using your card to avail more bank offers.&nbsp;</p>
                <p dir="ltr"><strong>Q.</strong> When should I book to get the best flight ticket prices?</p>
                <p><strong>Ans:</strong> For domestic flight tickets, if you want to avail the best prices, then it is
                    recommended that you should book the tickets at least three to four weeks prior to the date of travel. For
                    the best international flight ticket prices, you should book seven to eight weeks prior to the date of
                    travel.&nbsp;</p>
                <p dir="ltr" />
                <p dir="ltr"><strong>Q. </strong>Can I get a full refund on my cancelled ticket?</p>
                <p dir="ltr"><strong>Ans:</strong> There is cancellation protection insurance available at a nominal price that
                    you can buy while booking your flight tickets on Flipkart. Under this insurance policy, you can get a full
                    refund if you cancel your flight for any reason. You can cancel your ticket up to 24 hours prior to travel,
                    and full refund is available on domestic tickets. Check the full policy here <a href="/liberty-insurance-store">T&amp;C page</a>.&nbsp;</p>
                <p><strong>Q.</strong> Should I book a seat for my infant?</p>
                <p><strong>Ans:</strong> Legally, a child under two years of age does not need a seat. But, if you prefer then
                    you can book a seat for your infant. The airfare for a child below two years and for above two years are
                    different as the children above two years of age need a seat for flying.&nbsp;</p>
                <p dir="ltr"><strong>Q.</strong> What are the classes for which flight tickets can be booked?</p>
                <p><strong>Ans:</strong> Most airlines offer Economy and Business Class. Some also have Premium Economy class.
                </p>
                <p dir="ltr"><strong>Q.</strong> How many seats can I book in a single booking?</p>
                <p><strong>Ans:</strong> On Flipkart, you can book up to nine tickets in a single booking.</p>
                <p dir="ltr"><strong>Q.</strong> How much time does it take to get my ticket confirmation?</p>
                <p><strong>Ans:</strong> Within a few minutes, you receive a confirmation email on your email ID that you
                    provided while booking the ticket.</p>
                <p dir="ltr"><strong>Q.</strong> Can I book tickets for another person using my account?</p>
                <p><strong>Ans:</strong> Yes, you can. At the time of booking, enter the correct details of the passenger.&nbsp;
                </p>
                <p dir="ltr"><strong>Q.</strong> How can I get a boarding pass for a booked ticket?</p>
                <p><strong>Ans:</strong> By showing the ticket confirmation email at the airport’s check-in counter you can
                    collect your boarding pass from the airline representatives. Or, you can do a web check-in on the airline’s
                    website and take a printout of the boarding pass.</p>
                <p dir="ltr"><strong>Q.</strong> Do I have to show ID proof when I check-in?</p>
                <p><strong>Ans:</strong> Yes, you need to show a valid ID card, such as your PAN card or driver’s licence, at
                    the time of checking in at the airport. You also need to show your passport for international travel.</p>
                <p dir="ltr"><strong>Q. </strong>How much baggage can I carry on a flight?</p>
                <p><strong>Ans:</strong> Different airlines have different baggage allowance policies. So, check with the
                    airline operators to know the exact baggage allowance and restrictions for your cabin baggage and checked-in
                    bags.&nbsp;</p>
                <p dir="ltr"><strong>Q.</strong> Can I pay later for my flight ticket bookings?</p>
                <p><strong>Ans:</strong> No, at present no such service is available on Flipkart. To successfully book a flight
                    ticket, you need to pay the full amount. However, we do have an EMI option.&nbsp;</p>
                <h2>Flight Ticket Booking on Flipkart</h2>
                <div />
                <p>Have you been eyeing a beautiful destination, but not doing the plane tickets to reach there, as they are
                    expensive? Do you want to skip taking help from different people and book your plane tickets at low prices?
                    If yes, then you can do your <strong>flight ticket booking</strong> on Flipkart at surprisingly affordable
                    prices. You can get your tickets for domestic flights and international flights at prices that are amazingly
                    cheap and pocket-friendly. Hence, you won't have to worry about not being able to visit your desired
                    destination due to financial reasons. Also, you won't have to call anyone and take help to go ahead with the
                    ticket booking process. The site has an easy-to-use interface. So you can navigate your way through it, and
                    by the time you are done with your booking, you will move a day closer to your travel date. You can open the
                    site and check the plane ticket prices for the domestic or international destinations that you want to
                    visit.&nbsp;</p>
                <p><strong>Do Flight Bookings Online</strong></p>
                <p>Gone are the days when only the rich could afford flight tickets. Now, not only the price of a plane ticket
                    is affordable, but the flight booking procedure is easy too. So, if you are planning a vacation and you are
                    looking for a site from where you can book cheap flight tickets easily, then you have found the correct
                    destination. Flipkart, apart from letting you buy products at reasonable prices, also takes care of your
                    travel needs. Thereby, any time you want to book a flight, you can check the ticket for your destination on
                    the site. You can even book overseas flight tickets. The plane tickets are available at modest prices, so
                    you won’t have to shell out a huge amount of money. The site has also curated several options for you.</p>
                <p><strong>Book Cheap Flights</strong></p>
                <p>If you have never landed on the site’s page before, and it is your first time, then do not worry. We will
                    help you navigate through the categories so that you can do your flight bookings in no time. You can check
                    the options below:</p>
                <p>Top Deals: In the “Top Deals” section, you will find several flight offers. By using the best flight offers
                    that are listed out by the site, you will be able to save money.</p>
                <p>Travel Checklist: Amongst other things, the “Travel Checklist” category will help you proceed with the web
                    check-in process. So, if you do not want to go through the hassle of waiting in long queues at the airport
                    to get your boarding pass, then you can do your web check-in at home. However, do not forget to check the
                    options and facilities that are available through web check-in for the flight which you have booked.&nbsp;
                </p>
                <p>Your Safety is Important to Us: If you are travelling by plane for the first time in your life, then you must
                    be very excited about the journey. Before embarking on it, we suggest you check the section “Your Safety is
                    Important to Us” on the site to know more about the safety guidelines and all such things.&nbsp;</p>
                <p>Best Deals: You can check the section “Best Deals” if you want more profit while doing your flight ticket
                    bookings. For example, if you are a loyal customer of the site and you have collected a lot of SuperCoins
                    through your purchases on the site, then you can use those to book your tickets. If you have to travel
                    somewhere urgently and you are running short of cash, then also the site lets you book tickets. You can
                    check the EMI option in this section and learn more about it.&nbsp;</p>
                <p><strong>Book Flights on Flipkart</strong></p>
                <p>Now, that you are aware of the options, you can go ahead and check the listed deals and all the other options
                    on the site. Once you check them through and through, you can enter your destination details and then do
                    your flight bookings in no time.&nbsp;</p>
                <h2>Hassle-free Flight Ticket Booking</h2>
                <p>You can now do your flight ticket booking for various destinations, both, domestic and international, at
                    prices that are affordable and cheap. To start with your booking process, you can open the Flipkart site. Do
                    not worry, as you will be thoroughly guided throughout the site’s easy booking procedure. Once you start,
                    your tickets will be done and confirmed in no time. So, you won’t have to rely on someone else, or any
                    expensive third-party agent to help you book your plane tickets. You will also end up saving money while
                    booking on the site.&nbsp;</p>
                <p>There are various destinations for which you can book your flights. So, be it Goa, Dubai, Berlin, Paris,
                    Chandigarh, and Mumbai, you can book your flight tickets to these places, and more such places at low
                    prices. You can choose the options as per your itinerary and book the tickets for the airline whose
                    departure and return timings fit your schedule.&nbsp;</p>
                <p><strong>Cheap Air Travel</strong></p>
                <p>As we mentioned above, your flight ticket booking procedure will be hassle-free, as the site will help you in
                    each step. This means, even if you are booking your plane tickets for the first time, you won’t face any
                    issue. You can enter your destination details and your dates to check which airlines are available. Once
                    those steps are done, you will get a list of all the airlines available for the dates that you specified.
                    You can compare the prices between the airlines, and then do your air tickets accordingly.&nbsp;</p>
                <p>To make your flight booking experience even more fruitful, you can apply the various flight offers that have
                    been made available for you by the site. The flight ticket offer codes are available for multiple airlines,
                    so if you have any particular airline in mind, you can book the ticket of that airline without spending a
                    fortune. You can apply the discount and offer codes and see the prices for the tickets dropping further.
                    While booking your cheap flight tickets, you can, at the same time, check the ticket prices for several
                    picturesque international destinations too. And, if you get cheap air tickets for places like Amsterdam or
                    Prague, then you can book the tickets for those places too.&nbsp;</p>
                <p><strong>Book Affordable Plane Tickets on Flipkart</strong></p>
                <p>Now that you know how to go about with your flight ticket booking, do not wait any longer to do your online
                    flight booking for your desired destination. You can check the dates and then go ahead with the bookings. If
                    you keep waiting, the chances for getting a flight on your desired day, time, and date might become bleak.
                    So, do not wait any further if you have already decided a place where you want to travel. You will end up
                    making good memories and also feel refreshed. This will help you stay happy too. Even if you are checking a
                    round-trip ticket for a business trip, then also you can make the most out of that trip. You can take a few
                    hours off from your meetings and explore the place and the local food. Once done, you will come back home
                    feeling happy, satisfied, and rejuvenated.&nbsp;</p>
                <h2><strong>Book Cheap Plane Tickets&nbsp;</strong></h2>
                <div />
                <p>Now that you are aware of where to procure your air tickets for cheap, we would like to help you with the
                    process a bit more. If you are doing your flight ticket booking for the first time, then you can check the
                    steps below for a fruitful and easy experience:</p>
                <div />
                <p>Book Cheap Air Tickets for a Round-trip or a One-way Trip: You can start your flight booking procedure by
                    telling the site whether you want to book your flight tickets for a round-trip or a one-way trip. If you
                    want to save more money by booking cheap flight tickets, we suggest you select the round-trip option.
                    However, if you are not sure of the return date from your destination, then you can choose the one-way
                    option.&nbsp;</p>
                <div />
                <p>Select the Time: If you want to search for flights that will depart in the early morning or late at night
                    on your desired date of travel, then you can do so by selecting an option from the list of choices which are
                    given on the left side of the page.&nbsp;</p>
                <div />
                <p>Book Tickets for Non-stop Flights: If you want to book a ticket from an airline that will drop you to your
                    destination without halting at another location, then you can select the "Non-stop" option from the left
                    side of the page.&nbsp;</p>
                <div />
                <p>Book Refundable Tickets: If, while booking your ticket, you are not 100% sure that you will be able to
                    travel on the date which you have specified, then you can select the "Refundable" option from the left side
                    of the page. So, even if you cancel your ticket before the date of flying, you will get your money back.
                    However, you must check the terms and conditions to know more about the process.&nbsp;</p>
                <div />
                <p>Apply Flight Offer Codes: The site has listed a plethora of flight ticket offer codes. You can select them
                    and apply while booking your tickets to help you save more money.&nbsp;</p>
                <div />
                <h2><strong>Easy Booking</strong></h2>
                <div />
                <p>You can check the options mentioned-above while doing your online flight booking. Once everything is
                    sorted, you can proceed with the flight ticket booking procedure on the site without any hassle.&nbsp;</p>
                <div />
                <h2>Flight Ticket Booking Made Convenient</h2>
                <p>We all want to travel, both, in and out of the country - don’t we? But, we blame the lack of those extra
                    bucks in our bank accounts as well as the price of plane tickets for our inability to go out and see the
                    world. However, if you changed a few things about how you plan your trips then you could visit all those
                    dream travel destinations that you’ve been talking about to your buddies at work. Do we have a secret recipe
                    that will make you rich? No. After all, it is impossible for one to become rich overnight (unless you
                    inherited parents’ fortune as Bruce Wayne did). What we have here is a means to keep the wanderlust within
                    you alive without having you to burn a hole in your pocket - online flight ticket booking. You may have seen
                    a lot of famous travellers on social media sites visiting 100s of countries. But, do you think that they’d
                    have made it this far if they kept spending a king’s ransom on plane tickets? Probably not. One of the major
                    factors that’s responsible for all the success that famous travellers have is achieved is their smartness.
                    But, how are they smarter than amateur travellers? Well, their ability to think and plan things in advance
                    is what separates them from the ‘wannabes’. Want to travel smart? Well, then try and follow some of the tips
                    and tricks that we have mentioned below:</p>
                <h2>Flight Ticket Booking Made Convenient</h2>
                <p>We all want to travel, both, in and out of the country - don’t we? But, we blame the lack of those extra
                    bucks in our bank accounts as well as the price of plane tickets for our inability to go out and see the
                    world. However, if you changed a few things about how you plan your trips then you could visit all those
                    dream travel destinations that you’ve been talking about to your buddies at work. Do we have a secret recipe
                    that will make you rich? No. After all, it is impossible for one to become rich overnight (unless you
                    inherited parents’ fortune as Bruce Wayne did). What we have here is a means to keep the wanderlust within
                    you alive without having you to burn a hole in your pocket - online flight ticket booking. You may have seen
                    a lot of famous travellers on social media sites visiting 100s of countries. But, do you think that they’d
                    have made it this far if they kept spending a king’s ransom on plane tickets? Probably not. One of the major
                    factors that’s responsible for all the success that famous travellers have is achieved is their smartness.
                    But, how are they smarter than amateur travellers? Well, their ability to think and plan things in advance
                    is what separates them from the ‘wannabes’. Want to travel smart? Well, then try and follow some of the tips
                    and tricks that we have mentioned below:</p>
                <p><strong>Try Online Flight Ticket Booking</strong></p>
                <p>Some of you might resort to your ‘trusted’ agent when it comes to booking plane tickets. Now, even though a
                    lot of you wouldn’t agree with us, you should know that there are a lot of travel agents who charge you with
                    some hidden fees in order to make a profit. Sounds unfair - right? But, you can easily avoid paying the
                    hidden fees by booking plane tickets online. By using online flight booking, you can easily check and
                    compare different flight ticket offers. This way, you can ensure that you aren’t overspending.</p>
                <p><strong>Book Your Flights in Advance</strong></p>
                <p>If you want to travel on a budget, then you should always aim for cheap flight tickets. But, aren’t all
                    tickets for flights supposed to be expensive? No, not if you book them in advance. You can easily save
                    hundreds, or even thousands of rupees, if you book tickets in advance as flight ticket booking sites offer
                    massive discounts when you do so. Quite an easy way to get cheap air tickets - right? Yes, flights offer you
                    this as well.</p>
                <p>Now, the process of online flight ticket booking may sound complicated, but it isn’t really. You just need a
                    device, such as a smartphone, through which you can get on the Internet and book a ticket online.</p>
                <h2>Try Online Flight Ticket Booking</h2>
                <p>Some of you might resort to your ‘trusted’ agent when it comes to booking plane tickets. Now, even though a
                    lot of you wouldn’t agree with us, you should know that there are a lot of travel agents who charge you with
                    some hidden fees in order to make a profit. Sounds unfair - right? But, you can easily avoid paying the
                    hidden fees by booking plane tickets online. By using online flight booking, you can easily check and
                    compare different flight ticket offers. This way, you can ensure that you aren’t overspending.</p>
                <h2>Book Your Flights in Advance</h2>
                <p>If you want to travel on a budget, then you should always aim for cheap flight tickets. But, aren’t all
                    tickets for flights supposed to be expensive? No, not if you book them in advance. You can easily save
                    hundreds, or even thousands of rupees, if you book tickets in advance as flight ticket booking sites offer
                    massive discounts when you do so. Quite an easy way to get cheap air tickets - right? Yes, flights offer you
                    this as well.</p>
                <p>Now, the process of online flight ticket booking may sound complicated, but it isn’t really. You just need a
                    device, such as a smartphone, through which you can get on the Internet and book a ticket online.</p>
            </div>


        </>
    )
}

export default Flight_booking