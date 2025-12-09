import { useState } from "react";
import cart from "../assets/images/cart-icon.png";
import arrow from "../assets/images/arrow-down.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const handleCartClick = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <header className="w-full absolute top-0 left-0 z-50">
      <nav className="max-w-[1280px] mx-auto flex items-center justify-between py-8 px-6">

        {/* LOGO */}
        <h1 className="text-white text-3xl font-gilroy font-bold">Panto</h1>

        {/* MENU */}
        <ul className="hidden md:flex items-center gap-10 font-gilroy text-white/80 text-lg">
          <li className="flex items-center gap-1 hover:text-white cursor-pointer">
            Furniture <img src={arrow} className="w-3" />
          </li>
          <li className="hover:text-white cursor-pointer">Shop</li>
          <li className="hover:text-white cursor-pointer">About Us</li>
          <li className="hover:text-white cursor-pointer">Contact</li>
        </ul>

        {/* CART ICON */}
        <div className="relative hidden md:flex items-center cursor-pointer" onClick={handleCartClick}>
          <img src={cart} alt="Cart" className="w-6" />
          
          {/* Cart Count */}
          <span className="absolute -top-2 -right-3 bg-accent w-5 h-5 
                           rounded-full flex items-center justify-center 
                           text-xs font-bold text-white">
            {cartCount}
          </span>
        </div>

        {/* MOBILE MENU ICON */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </nav>
    </header>
  );
}
