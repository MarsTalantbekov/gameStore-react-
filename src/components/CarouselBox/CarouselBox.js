import React from "react";
import Carousel from "react-bootstrap/Carousel";
import valhalla from "./img/valhalla1.jpg";
import forza from "./img/forza.jpg";
import "./carousel-box.css";

const CarouselBox = () => {
  return (
    <div className="carousel-box">
      <Carousel>
        <Carousel.Item>
          <img className="icon first" src={forza} />

          <Carousel.Caption>
            <h3>Forza Horizon 5</h3>
            <p>Вас ждёт бесконечный калейдоскоп приключений Horizon!</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="icon second" src={valhalla} />

          <Carousel.Caption>
            <h3>Assassin's Creed Valhalla</h3>
            <p>Assassin’s Creed Valhalla — мультиплатформенная компьютерная игра в жанре action/RPG</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
};

export default CarouselBox;
