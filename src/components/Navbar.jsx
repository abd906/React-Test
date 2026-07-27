import React from 'react';
import { BrowserRouter, Routes,Route,Link } from 'react-router-dom'


const Navbar = () => {

    return (
        <nav>
            {/* <div className="nav-wrapper">
                <a href="#" className="brand-logo right">Logo</a>
                <ul id="nav-mobile" className="left hide-on-med-and-down">
                    <li><a href="/Home">Home</a></li>
                    <li><a href="/Contact">Contact</a></li>
                    <li><a href="/About">About</a></li>
                </ul>
            </div> */}
             <div className="nav-wrapper">
                <a href="#" className="brand-logo right">Logo</a>
                <ul id="nav-mobile" className="left hide-on-med-and-down">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/Contact">Contact</Link></li>
                    <li><Link to="/About">About</Link></li>
                </ul>
            </div>
        </nav>

    )
}

export default Navbar;
