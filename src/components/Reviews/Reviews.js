import React, { useState } from "react";
import sekiro from "./img/sekiro.jpg";
import tlou from "./img/the-last-of-us.jpg";
import rage from "./img/rage.jpg";
import crackdown from "./img/crackdown.jpg";
import rdr from "./img/rdr2.jpg";
import "./Reviews.css";

const Reviews = () => {
  const [toggleState, setToggleState] = useState(1);

  const toggleTab = (index) => {
    setToggleState(index);
  };

  return (
    <div className="reviews">
      <div className="bloc-content">
        <h3 className="news-title">Поледние Отзывы</h3>
        <div className="bloc-tabs">
          <button
            className={toggleState === 1 ? "tabs active-tabs" : "tabs"}
            onClick={() => toggleTab(1)}
          >
            Все
          </button>
          <button
            className={toggleState === 2 ? "tabs active-tabs" : "tabs"}
            onClick={() => toggleTab(2)}
          >
            PS4
          </button>
          <button
            className={toggleState === 3 ? "tabs active-tabs" : "tabs"}
            onClick={() => toggleTab(3)}
          >
            XBOX ONE
          </button>
        </div>

        <div className="content-tabs">
          <div
            className={
              toggleState === 1 ? "content  active-content" : "content"
            }
          >
            <div className="games-reviews">
              <div className="sekiro">
                <img className="sekiro-img content-img-reviews" src={sekiro} />
                <div className="text">
                  <div className="platform-date">
                    <p className="platform">PS4</p>
                    <p className="reviews-date">Март 23, 2022</p>
                  </div>
                  <p className="content-title">
                    Лучшая игра, в которую мне довелось играть. Сюжет игры
                    хороший и зашел моим знакомым, которые не играют в игры.
                  </p>
                  <p className="user-reviews">- Jakson Grant</p>
                </div>
              </div>

              <div className="sekiro">
                <img className="sekiro-img content-img-reviews" src={tlou} />
                <div className="text">
                  <div className="platform-date">
                    <p className="platform">PS4</p>
                    <p className="reviews-date">Март 23, 2022</p>
                  </div>
                  <p className="content-title">
                    Игра очень понравилась! Сюжет хороший. Хорошо продуманный
                    мир. До этого играли в игры с открытым миром но в этой игре
                    ( отсутствие такового) не стало проблемой.
                  </p>
                  <p className="user-reviews">- VolhaRick</p>
                </div>
              </div>

              <div className="sekiro">
                <img className="sekiro-img content-img-reviews" src={rage} />
                <div className="text">
                  <div className="platform-date">
                    <p className="platform">PS4</p>
                    <p className="reviews-date">Март 23, 2022</p>
                  </div>
                  <p className="content-title">
                    Проходняк, нет ничего запоминающегося, все откуда-то было
                    позаимствовано: цвета из фар край нью доун, способности из
                    дума этернал, сюжет из первой части рейджа
                  </p>
                  <p className="user-reviews">- Arrantau</p>
                </div>
              </div>

              <div className="sekiro">
                <img
                  className="sekiro-img content-img-reviews"
                  src={crackdown}
                />
                <div className="text">
                  <div className="platform-date">
                    <p className="platform">XBOX ONE</p>
                    <p className="reviews-date">Март 23, 2022</p>
                  </div>
                  <p className="content-title">
                    Crackdown - экшен, в котором игрокам предстоит максимально
                    быстро и жестоко расправляться с представителями преступного
                    мира.
                  </p>
                  <p className="user-reviews">- Jakson Grant</p>
                </div>
              </div>

              <div className="sekiro">
                <img className="sekiro-img content-img-reviews" src={rdr} />
                <div className="text">
                  <div className="platform-date">
                    <p className="platform">XBOX ONE</p>
                    <p className="reviews-date">Март 23, 2022</p>
                  </div>
                  <p className="content-title">
                    Как же эту игру в свое время перехайпили, сколько плюсов о
                    ней рассказали, а на деле оказалось, что это типичная "убей
                    / принеси" игра, где 80% времени вы просто тупо куда-то
                    скачите. Сюжет трешовый и предсказуемый , некоторые миссии
                    асбурды.
                  </p>
                  <p className="user-reviews">- Lance_D</p>
                </div>
              </div>
            </div>
          </div>

          <div
            className={
              toggleState === 2 ? "content  active-content" : "content"
            }
          >
            <div className="sekiro">
              <img className="sekiro-img content-img-reviews" src={sekiro} />
              <div className="text">
                <div className="platform-date">
                  <p className="platform">PS4</p>
                  <p className="reviews-date">Март 23, 2022</p>
                </div>
                <p className="content-title">
                  Лучшая игра, в которую мне довелось играть. Сюжет игры хороший
                  и зашел моим знакомым, которые не играют в игры.
                </p>
                <p className="user-reviews">- Jakson Grant</p>
              </div>
            </div>

            <div className="sekiro">
              <img className="sekiro-img content-img-reviews" src={tlou} />
              <div className="text">
                <div className="platform-date">
                  <p className="platform">PS4</p>
                  <p className="reviews-date">Март 23, 2022</p>
                </div>
                <p className="content-title">
                  Игра очень понравилась! Сюжет хороший. Хорошо продуманный мир.
                  До этого играли в игры с открытым миром но в этой игре (
                  отсутствие такового) не стало проблемой.
                </p>
                <p className="user-reviews">- VolhaRick</p>
              </div>
            </div>

            <div className="sekiro">
              <img className="sekiro-img content-img-reviews" src={rage} />
              <div className="text">
                <div className="platform-date">
                  <p className="platform">PS4</p>
                  <p className="reviews-date">Март 23, 2022</p>
                </div>
                <p className="content-title">
                  Проходняк, нет ничего запоминающегося, все откуда-то было
                  позаимствовано: цвета из фар край нью доун, способности из
                  дума этернал, сюжет из первой части рейджа
                </p>
                <p className="user-reviews">- Arrantau</p>
              </div>
            </div>
          </div>

          <div
            className={
              toggleState === 3 ? "content  active-content" : "content"
            }
          >
            <div className="sekiro">
              <img className="sekiro-img content-img-reviews" src={crackdown} />
              <div className="text">
                <div className="platform-date">
                  <p className="platform">XBOX ONE</p>
                  <p className="reviews-date">Март 23, 2022</p>
                </div>
                <p className="content-title">
                  Crackdown - экшен, в котором игрокам предстоит максимально
                  быстро и жестоко расправляться с представителями преступного
                  мира.
                </p>
                <p className="user-reviews">- Jakson Grant</p>
              </div>
            </div>

            <div className="sekiro">
              <img className="sekiro-img content-img-reviews" src={rdr} />
              <div className="text">
                <div className="platform-date">
                  <p className="platform">XBOX ONE</p>
                  <p className="reviews-date">Март 23, 2022</p>
                </div>
                <p className="content-title">
                  Как же эту игру в свое время перехайпили, сколько плюсов о ней
                  рассказали, а на деле оказалось, что это типичная "убей /
                  принеси" игра, где 80% времени вы просто тупо куда-то скачите.
                  Сюжет трешовый и предсказуемый , некоторые миссии асбурды.
                </p>
                <p className="user-reviews">- Lance_D</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="upcoming-games">
        <h4 className="upcoming-title">Лучшие предстоящие игры</h4>
        <div className="first block">
            <div className="first number">1</div>
            <h5>S.T.A.L.K.E.R 2</h5>
        </div>
        <div className="first block">
            <div className="first number">2</div>
            <h5>Dying Light 2</h5>
        </div>
        <div className="first block">
            <div className="first number">3</div>
            <h5>Beyond Good & Evil</h5>
        </div>
        <div className="first block">
            <div className="first number">4</div>
            <h5>Avatar</h5>
        </div>
        <div className="first block">
            <div className="first number">5</div>
            <h5>God of War</h5>
        </div>
        <div className="first block">
            <div className="first number">6</div>
            <h5>Dead Island 2</h5>
        </div>
        <div className="first block">
            <div className="first number">7</div>
            <h5>Werewolf</h5>
        </div>
        <div className="first block">
            <div className="first number">8</div>
            <h5>Starfield</h5>
        </div>
        <div className="first block">
            <div className="first number">9</div>
            <h5>A Plague Tale</h5>
        </div>
        <div className="first block">
            <div className="first number">10</div>
            <h5>Black Myth</h5>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
