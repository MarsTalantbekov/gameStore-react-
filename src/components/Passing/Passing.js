import React from "react";
import "./Passing.css";

const Passing = () => {
  return (
    <div className="passing">
      <div className="iframe">
          <div className="mk-iframe">
      <h2 className="passing__title">Прохождение</h2>
      <p className="passing__descr">Наш канал на Ютубе</p>
        <iframe
          className="mk-11"
          width="560"
          height="315"
          src="https://www.youtube.com/embed/TT7ZXk6Rg9Y?controls=0"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
        <h5 className="mk-title">Mortal Kombat 11</h5>
        </div>
        <div className="dark-left">
          <iframe
            className="dark-souls"
            width="300"
            height="200"
            src="https://www.youtube.com/embed/0zP1Drx-HDo?controls=0"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
          <h5 className="dark-souls-title">Dark Souls</h5>
          <iframe
            className="left4"
            width="300"
            height="200"
            src="https://www.youtube.com/embed/9AHl6Z8FTtk?controls=0"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
          <h5 className="left4-title">Left 4 Dead 2</h5>
        </div>

        <div className="skyrim-tlou">
          <iframe
            width="300"
            height="200"
            src="https://www.youtube.com/embed/5DvejA7d_qo?controls=0"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
          <h5 className="skyrim-title">Skyrim</h5>
          <iframe
            width="300"
            height="200"
            src="https://www.youtube.com/embed/9Grinj0dudY?controls=0"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
          <h5 className="tlou-title">The Lust of Us</h5>
        </div>
      </div>
    </div>
  );
};

export default Passing;
