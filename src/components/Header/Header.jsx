import React from 'react';
import Logo from '../Logo';
import HeaderText from './HeaderText';
import HeaderExchangeBar from './HeaderExchangeBar';

function Header() {
  return (
    <header className="headerContainer">
      <div className="headerLogoShell">
        <Logo />
        <HeaderText />
      </div>
      <HeaderExchangeBar />
    </header>
  );
}

export default Header;
