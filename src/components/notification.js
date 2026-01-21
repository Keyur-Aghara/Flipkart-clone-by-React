import react from "react";
import './notification.css'
function Notification() {
    return (
        <>
            <div className="container">
                <div className="sidebar">
                    <div className="sidebar-header">
                        <div className="notification-icon" />
                        <div className="sidebar-title">Notification Preferences</div>
                    </div>
                    <div className="sidebar-menu">
                        <div className="menu-item active">Desktop Notifications</div>
                    </div>
                </div>
                <div className="main-content">
                    <div className="background-elements">
                        <div className="bg-element" />
                        <div className="bg-element" />
                        <div className="bg-element" />
                    </div>
                    <div className="content-header">Desktop Notifications</div>
                    <div className="notification-item" style={{ width: 500 }}>
                        <input type="checkbox" />
                        <div className="notification-content">
                            <div className="notification-title">My Orders</div>
                            <div className="notification-description">Latest updates on your orders</div>
                        </div>
                        <div className="dropdown-arrow">▼</div>
                    </div>
                    <div className="notification-item" style={{ width: 500 }}>
                        <input type="checkbox" />
                        <div className="notification-content">
                            <div className="notification-title">Reminders</div>
                            <div className="notification-description">Price Drops, Back-in-stock Products, etc.</div>
                        </div>
                        <div className="dropdown-arrow">▼</div>
                    </div>
                    <div className="notification-item" style={{ width: 500 }}>
                        <input type="checkbox" />
                        <div className="notification-content">
                            <div className="notification-title">Recommendations by Flipkart</div>
                            <div className="notification-description">Products, offers and curated content based on your interest</div>
                        </div>
                        <div className="dropdown-arrow">▼</div>
                    </div>
                    <div className="notification-item" style={{ width: 500 }}>
                        <input type="checkbox" />
                        <div className="notification-content">
                            <div className="notification-title">New Offers</div>
                            <div className="notification-description">Top Deals and more</div>
                        </div>
                        <div className="dropdown-arrow">▼</div>
                    </div>
                    <div className="notification-item" style={{ width: 500 }}>
                        <input type="checkbox" />
                        <div className="notification-content">
                            <div className="notification-title">My Flipkart Community</div>
                            <div className="notification-description">Profile updates, Newsletters, etc.</div>
                        </div>
                        <div className="dropdown-arrow">▼</div>
                    </div>
                    <div className="notification-item" style={{ width: 500 }}>
                        <input type="checkbox" />
                        <div className="notification-content">
                            <div className="notification-title">Feedback and Review</div>
                            <div className="notification-description">Rating and Reviews for your purchase</div>
                        </div>
                        <div className="dropdown-arrow">▼</div>
                    </div>
                    <div className="notification-popup">
                        <div className="popup-icon">🔕</div>
                        <div className="popup-message">
                            Oops! You are missing out on a lot of important notifications. Please switch it on from Browser Settings.
                        </div>
                        <div className="popup-instructions">
                            <div className="lock-icon">🔒</div>
                            <div>
                                <span style={{ color: '#4caf50' }}>How to Unblock</span><br />
                                <span className="popup-path">&gt; Notifications &gt; Allow</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
export default Notification