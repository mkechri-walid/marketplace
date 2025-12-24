import React from 'react';  
import { Link } from "react-router-dom";

const Nav = () => {
  const links = ["Home", "Categorie", "About"];

  const linkStyle = {
    color: 'black',
    textDecoration: 'none'
  };

  const linkHoverStyle = {
    color: 'black'
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <Link className="navbar-brand" to={'/'}><b>AZ-Marketplace</b></Link> 

      <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav mr-auto menu">
          {links.map(link => {
            if (link === "Categorie") {
              return (
                <li className="nav-item dropdown mr-4" key={link}>
<a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false" style={{ color: 'white' }}>
  Categorie
</a>

                  <div className="dropdown-menu" aria-labelledby="navbarDropdown">
                    <Link 
                      className="dropdown-item" 
                      to="/Vetement" 
                      style={linkStyle}
                      onMouseEnter={e => e.currentTarget.style.color = linkHoverStyle.color}
                      onMouseLeave={e => e.currentTarget.style.color = linkStyle.color}
                    >
                      Vetement
                    </Link>
                    <Link 
                      className="dropdown-item" 
                      to="/Meuble" 
                      style={linkStyle}
                      onMouseEnter={e => e.currentTarget.style.color = linkHoverStyle.color}
                      onMouseLeave={e => e.currentTarget.style.color = linkStyle.color}
                    >
                      Meuble
                    </Link>
                    <Link 
                      className="dropdown-item" 
                      to="/Informatique" 
                      style={linkStyle}
                      onMouseEnter={e => e.currentTarget.style.color = linkHoverStyle.color}
                      onMouseLeave={e => e.currentTarget.style.color = linkStyle.color}
                    >
                      Informatique
                    </Link>
                    <Link 
                      className="dropdown-item" 
                      to="/Accessoire" 
                      style={linkStyle}
                      onMouseEnter={e => e.currentTarget.style.color = linkHoverStyle.color}
                      onMouseLeave={e => e.currentTarget.style.color = linkStyle.color}
                    >
                      Accessoire
                    </Link>
                  </div>
                </li>
              );
            } else {
              return (
            <li className='nav-item mr-4' key={link}>
              <Link className="nav-link" to={`/${link === "Home" ? "" : link.toLowerCase()}`} style={{ color: 'white' }}>
                {link}
              </Link>
            </li>

              );
            }
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Nav;
