
import React, { useState } from 'react';

import './Navbar.css';

function Navbar({onSearch}){
    const [keyword, setKeyword] = useState('');
    const [showAbout,setShowAbout] =useState(false);

    const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(keyword);
    };

    const handleAboutClick=() => {
        setShowAbout(!showAbout);
    };

    

    return (
      <>
        <nav className="navbar">
            <div className="logo">📰 NewsPortal</div>
            <form onSubmit={handleSubmit} className="search-bar">
                <input
                    type="text"
                    value={keyword}
                    placeholder="Search news..."
                    onChange={(e) => setKeyword(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>
            
            <div className="nav-links">
                  <button className="about-btn" onClick={handleAboutClick}>About Us</button>
                
               
            </div>
        </nav>

        {showAbout && (
            <div className="about-section">
                <p> 
                    Welcome to NewsPortal! We provide the latest news across categories including 
                     Business, Health, Technology, Sports, and more. Stay informed with trusted sources!
                </p>
            </div>
        )}
    </>


        
    );
}
export default Navbar;
