import React from 'react';  
const Footer = () => { 
  return (
    <nav >
      <a className="navbar-brand" href="#">
        <small>© Copyright - All Rights Reserved - {new Date().getFullYear()}</small>
      </a>
    </nav>)
}  
export default Footer 
