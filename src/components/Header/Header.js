import React, { useContext } from "react";
import { Link } from "react-router-dom";
import CartBlock from "../CartBlock/CartBlock";
import { Context } from "../../context/Context";
import { CgProfile } from "react-icons/cg";
import { GrFacebookOption } from "react-icons/gr"
import HeaderImg from "../Header-Img/HeaderImg";
import gta5 from "./img/gta-5.jpg";
import "./Header.css";

const Header = () => {
  const { user } = useContext(Context);

  return (
    <header>
    <div className="header">
      <div className="wrapper">
        <Link to="/homepage" className="header__store-title">
          GG Store
        </Link>
        <div className="rout">
        <Link className="homepage" to="/">Главная</Link>
        <Link className="gamepage" to="/gamepage">Игры</Link>
        </div>
      </div>
    
      <div className="register-login">
        {user ? (
          <Link to="/profile">
            <CgProfile
              className="icon-header"
              size={25}
              style={{
                marginRight: "15px"
              }}
            />
          </Link>
        ) : (
          <Link to="/login">
            <CgProfile 
            className="icon-header"
            size={25}
            style={{
                marginRight: "15px"
              }}
            />
          </Link>
        )}

        <div className="wrapper header__cart-btn-wrapper">
          <CartBlock/>
        </div>
      </div>

      {/* <CarouselBox/>*/}
    </div>
    </header>
  );
};

export default Header;
// IoMdExit - icon exit
