import React, { useState } from "react";
import assassin from "./img/asssassin-creed.jpg";
import mortalKombat from "./img/mortal-combat.jpg";
import fortnite from "./img/fortnite.jpg";
import dota from "./img/dota2.jpg";
import csgo from "./img/cs-go.jpg";
import cod from "./img/call-of-duty.jpg";
import "./news.css";

const News = () => {
  const [toggleState, setToggleState] = useState(1);

  const toggleTab = (index) => {
    setToggleState(index);
  };

  return (
    <div className="news">
      <h3 className="news-title">Новости</h3>
      <div className="bloc-tabs">
        <button
          className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
          onClick={() => toggleTab(1)}
        >
          Все новости
        </button>
        <button
          className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
          onClick={() => toggleTab(2)}
        >
          Релиз
        </button>
        <button
          className={toggleState === 3 ? "tabs active-tabs" : "tabs"}
          onClick={() => toggleTab(3)}
        >
          Playstation
        </button>
      </div>

      <div className="content-tabs">
        <div
          className={toggleState === 1 ? "content  active-content" : "content"}
        >
          <div className="games">
            <div className="assassin-cs-go">
              <div className="assassin">
                <img className="assassin-img content-img" src={assassin} />
                <p className="news-date">Март 23, 2022</p>
                <h4 className="content-title">
                  "Осада Парижа" и <br />
                  Интерактивный тур уже <br />
                  скоро увидят свет.
                </h4>
              </div>

              <div className="cs-go">
                <img className="cs-go-img content-img" src={csgo} />
                <p className="news-date">Март 23, 2022</p>
                <h4 className="content-title">
                  "Осада Парижа" и <br />
                  Интерактивный тур уже <br />
                  скоро увидят свет.
                </h4>
              </div>
            </div>

            <div className="mk-fortnite">
              <div className="mk">
                <img className="mk-img content-img" src={mortalKombat} />
                <p className="news-date">Март 23, 2022</p>
                <h4 className="content-title">
                  В Mortal Kombat 12 <br />
                  может появиться герои из <br />
                  прошлых частей
                </h4>
              </div>

              <div className="fortnite">
                <img className="fortnite-img content-img" src={fortnite} />
                <p className="news-date">Март 23, 2022</p>
                <h4 className="content-title">
                  Боевой пропуск Второго <br />
                  сезона Третьей главы!
                </h4>
              </div>
            </div>

            <div className="dota-cod">
              <div className="cod">
                <img className="cod-img content-img" src={cod} />
                <p className="news-date">Март 23, 2022</p>
                <h4 className="content-title">
                  Шутер вновь возвращается в окопы Второй мировой, но на этот
                  раз — с советской снайпершей Полиной.
                </h4>
              </div>

              <div className="dota">
                <img className="dota-img content-img" src={dota} />
                <p className="news-date">Март 23, 2022</p>
                <h4 className="content-title">
                  Valve добавила в Доту пять клубов поддержки
                </h4>
              </div>
            </div>
          </div>
        </div>

        <div
          className={toggleState === 2 ? "content  active-content" : "content"}
        >
          <div className="releases">
            <div className="releases__cod">
              <img className="cod-img content-img" src={cod} />
              <p className="news-date">Март 23, 2022</p>
              <h4 className="content-title">
                Шутер вновь возвращается в окопы Второй мировой, но на этот раз
                — с советской снайпершей Полиной.
              </h4>
            </div>

            <div className="releases__assassin">
              <img className="assassin-img content-img" src={assassin} />
              <p className="news-date">Март 23, 2022</p>
              <h4 className="content-title">
                "Осада Парижа" и <br />
                Интерактивный тур уже <br />
                скоро увидят свет.
              </h4>
            </div>
          </div>
        </div>

        <div
          className={toggleState === 3 ? "content  active-content" : "content"}
        >
          <div className="ps">
            <div className="ps__assassin">
              <img className="assassin-img content-img" src={assassin} />
              <p className="news-date">Март 23, 2022</p>
              <h4 className="content-title">
                "Осада Парижа" и <br />
                Интерактивный тур уже <br />
                скоро увидят свет.
              </h4>
            </div>

            <div className="ps__mk">
              <img className="mk-img content-img" src={mortalKombat} />
              <p className="news-date">Март 23, 2022</p>
              <h4 className="content-title">
                В Mortal Kombat 12 <br />
                может появиться герои из <br />
                прошлых частей
              </h4>
            </div>

            <div className="ps__fortnite">
              <img className="fortnite-img content-img" src={fortnite} />
              <p className="news-date">Март 23, 2022</p>
              <h4 className="content-title">
                Боевой пропуск Второго <br />
                сезона Третьей главы!
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
