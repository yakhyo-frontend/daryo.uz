import "./navbar.css";
import React from "react";

// IMAGES BELOW
import UserIcon from "../../assets/images/user-line (1).svg";
import SearchIcon from "../../assets/images/search-line (2).svg";
import GlobalIcon from "../../assets/images/global-line.svg";
import SunIcon from "../../assets/images/sun-line.svg";

function Navbar() {

  return (
    <div>
      <div className="top-bar container">
        <div className="top-bar-inner">
          <div className="weather-currency">
            <span className="weather"><img src={SunIcon} width={20} alt="Sun Icon" /> <span style={{color: 'black', fontSize: '17px', fontWeight: '400'}}>29°C Toshkent</span></span>
            <span className="currency" style={{color: 'black'}}>USD : 12,179.85 <span style={{color: 'grey'}}>so'm</span></span>
            <span className="currency" style={{color: 'black'}}>EUR : 14,053.38 <span style={{color: 'grey'}}>so'm</span></span>
            <span className="currency" style={{color: 'black'}}>RUB : 166.54 <span style={{color: 'grey'}}>so'm</span></span>
          </div>
          <div className="top-actions">
            <img src={GlobalIcon} width={25} alt="Global icon" />
            <div class="lang-select-wrapper">
  <select name="languages" id="languages" class="lang-select">
    <option value="uzbek">O'zbekc href=''a</option>
    <option value="russian">Ruscha</option>
    <option value="english">Inglizcha</option>
  </select>
</div>
          </div>
        </div>
      </div>
      <nav className="navbar container">
        <h1 className="nav-icon">DARYO</h1>
        <ul className="nav-list">
          <li className="nav-item active">
            <a href='#home' className="nav-link">
              <span>O'zbekiston</span>
            </a>
          </li>
          <li className="nav-item">
            <a href='#about' className="nav-link">
              Markaziy Osiyo
            </a>
          </li>
          <li className="nav-item">
            <a href='#contact' className="nav-link">
              Dunyo
            </a>
          </li>
          <li className="nav-item">
            <a href='#support' className="nav-link">
              Pul
            </a>
          </li>
          <li className="nav-item">
            <a href='#projects' className="nav-link">
              Sport
            </a>
          </li>
          <li className="nav-item">
            <a href='#lifestyle' className="nav-link">
              Layfstayl
            </a>
          </li>
        </ul>
        <div className="search-box">
          <img src={SearchIcon} width={25} alt="Search Icon" />
        </div>
        <div className="user-box">
          <img src={UserIcon} width={25} alt="User Icon" />
          <p className="user-title">Kabinet</p>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
