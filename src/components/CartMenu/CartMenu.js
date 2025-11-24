import React, { useContext } from "react";
import { Link } from "react-router-dom"
import Button from "../Button/Button";
import { calcTotalPrice } from "../utils";
import CartItem from "../CartItem/CartItem";
import { Context } from "../../context/Context";
import "./CartMenu.css";

const CartMenu = ({ items, onClick }) => {

  const { user } = useContext(Context);

  return (
    <div className="cart-menu">
      <div className="cart-menu__games-list">
        {items.length > 0
          ? items.map((game) => (
              <CartItem
                key={game.title}
                price={game.price}
                title={game.title}
                id={game.id}
              />
            ))
          : "Корзина пуста"}
      </div>
      {items.length > 0 ? (
        <div className="cart-menu__arrange">
          <div className="cart-menu__total-price">
            <span>Итого: </span>
            <span>{calcTotalPrice(items)} с.</span>
          </div>
          { user ? 
          <Button type="primary" size="m" onClick={onClick}>
            Оформить заказ
          </Button> :
          <Link to="/register">
            <Button type="primary" size="m">
            Оформить заказ
          </Button>
          </Link>
          }
        </div>
      ) : null}
    </div>
  );
};

export default CartMenu;
