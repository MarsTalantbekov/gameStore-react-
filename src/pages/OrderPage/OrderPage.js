import React, {useState} from "react";
import { useSelector } from "react-redux";
import { Modal, Form } from "react-bootstrap";
import OrderItem from "../../components/OrderItem/OrderItem";
import { calcTotalPrice, enumerate } from "../../components/utils";
import "./OrderPage.css";

const OrderPage = () => {
  const [showModal, setShowModal] = useState(false);

  const items = useSelector((state) => state.cart.itemsInCart);

  if (items.length < 1) {
    return <h1 className="order-title" style={{
      fontWeight: "bold",
      marginLeft: "10%"
    }}>Ваша корзина пуста</h1>;
  }

  const handleHeaderClose = () => setShowModal(false);
  const handleHeaderShow = () => setShowModal(true);

  return (
    <div className="order-page">
      <div className="order-game">
        <div className="order-page__left">
          {items.map((game) => (
            <OrderItem game={game} />
          ))}
        </div>
        <div className="order-page__right">
          <div className="order-page__total-price">
            <span>
              {items.length}{" "}
              {enumerate(items.length, ["товар", "товара", "товаров"])} на сумму{" "}
              {calcTotalPrice(items)} с.
            </span>
          </div>
        </div>
        
      <div className="show-btn">
        <button className="form-btn" onClick={handleHeaderShow}>
          Купить
        </button>
      </div>
      </div>

      <Modal show={showModal} onHide={handleHeaderClose}>
        <Modal.Header closeButton>
          <Modal.Title style={{fontWeight: "bold"}}>Форма покупки товара</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form className="order-form">
            <Form.Group controlId="formBasicUserName">
              <Form.Label>Ваш e-mail</Form.Label>
              <Form.Control type="text" />
            </Form.Group>

            <Form.Group controlId="formBasicNameCard">
              <Form.Label>Название вашей карточки</Form.Label>
              <Form.Control type="text" />
            </Form.Group>

            <Form.Group controlId="formBasicNumber">
              <Form.Label>Номер карты</Form.Label>
              <Form.Control type="text" />
            </Form.Group>
            <div className="btn-modal">
            <button
              className="form-btn"
              style={{
                margin: "15px 20px 15px 0",
              }}
            >
              Купить
            </button>
            <button
              className="form-btn"
              style={{
                margin: "15px 20px 15px 0",
              }}
            >
              Назад
            </button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default OrderPage;
