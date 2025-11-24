import React from "react";
import warship from "./warship.jpg";
import assassin from "./assassin-latest.jpg";
import "./Latest.css";

const Latest = () => {
  return (
    <div className="latest">

      <div className="warship">
        <div className="last-text">
          <h5 className="last-title">Самые популярные</h5>
          <p className="last-descr">Battlefield <br/> 4: Морской Удар</p>
          </div>
          <img className="last-img" src={warship} />
      </div>

  

      <div className="assassin-latest">
        <div className="last-text">
          <h5 className="last-title">Последняя Игра</h5>
          <p className="last-descr">
            Assassin's <br/> Creed Unity
          </p>
          </div>
          <img className="last-img" src={assassin} />
      </div>

    </div>
  );
};

export default Latest;
