import { useState } from "react";
import Logo from "./Logo.jsx";
import SearchBar from "./SearchBar.jsx";
import CartButton from "./CartButton.jsx";
import "./Header.css";

const Header = () => {
  const [itemCount] = useState(0);

  const handleCartClick = () => {
    window.location.href = "/cart";
  };

  return (
    <header className="site-header">
      <nav className="header-nav">
        <Logo />
        <SearchBar />
        <CartButton itemCount={itemCount} onClick={handleCartClick} />
      </nav>
    </header>
  );
};

export default Header;
