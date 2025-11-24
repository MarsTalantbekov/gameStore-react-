import React from "react";
import Nathan from "./img/nathan.png";
import Sam from "./img/sam.png";
import joel from "./img/joel.png";
import elli from "./img/elli.png";
import "./Card.css";

const Card = () => {
  return (
    <div className="body">
      <div className="container-card">
        <div className="card">
          <div className="content-card">
            <h2>Джоэл Миллер</h2>
            <p>
              Безжалостный контрабандист, выживающий в условиях эпидемии
              кордицепсной церебральной инфекции, которая уничтожила практически
              всё человечество
            </p>
            <a href="https://thelastofus.fandom.com/ru/wiki/%D0%94%D0%B6%D0%BE%D1%8D%D0%BB" target="_blank">Читать</a>
          </div>
          <img src={joel} />
        </div>
        <div className="card">
          <div className="content-card">
            <h2>Элли Уильямс</h2>
            <p>
              Элли — одна из выживших в условиях пандемии кордицепсной
              церебральной инфекции и обладатель иммунитета против заражения.
            </p>
            <a href="https://thelastofus.fandom.com/ru/wiki/%D0%AD%D0%BB%D0%BB%D0%B8" target="_blank">
              Читать
            </a>
          </div>
          <img src={elli} />
        </div>
      </div>
    </div>
  );
};

export default Card;
