import React from 'react';

function NavBar() {
  return (
    <nav className='navbar navbar-expand-lg  rounded' style={{backgroundColor:'#FF0000'}}>
      <div className='container-fluid justify-content-around'>
        <a className='navbar-brand text-uppercase' href='/'><img src='logo.png' alt='logo' className='logo' /></a>

        <button className='navbar-toggler bg-light' type='button' data-bs-toggle='collapse' data-bs-target='#navbarNav' aria-controls='navbarNav' aria-expanded='false' aria-label='Toggle navigation'>
          <span className='navbar-toggler-icon'></span>
        </button>

        <div className='collapse navbar-collapse justify-content-center' id='navbarNav'>
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link text-uppercase link-light" href='/'>Accueil</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-uppercase link-light" href='/'>A propos</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-uppercase link-light" href='/'>Services</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-uppercase link-light" href='/'>Contacts</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;