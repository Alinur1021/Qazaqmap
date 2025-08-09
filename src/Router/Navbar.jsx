import React from "react";
import {Link} from 'react-router-dom';

function Navbar() {
    return (
        <div>
            <Link to="/About">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/Home">Home</Link>
        </div>
    )
}

export default Navbar;