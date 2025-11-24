import React from "react";
import "./HomePage.css";
import GameItem from "../../components/GameItem/GameItem";
import CarouselBox from "../../components/CarouselBox/CarouselBox";

const GAMES = [
  {
    image: "/game-covers/forza_5.jpeg",
    title: "Forza Horizon 5",
    genres: ["Гонки", "Симулятор", "Открытый мир"],
    price: 2343,
    video: "https://www.youtube.com/embed/FYH9n37B7Yw",
    id: 1,
    description:
      "Вас ждёт бесконечный калейдоскоп приключений Horizon! Совершайте увлекательные поездки по невероятно красивому и самобытному миру Мексики за рулём величайших автомобилей в истории. Начните своё приключение Horizon уже сегодня, добавив игру в свой список желаний!",
  },
  {
    image: "/game-covers/cs-go.jpeg",
    title: "Counter-Strike: Global Offensive",
    genres: ["От первого лица", "Шутер", "Экшен"],
    video: "https://www.youtube.com/watch?v=edYCtaNueQY",
    price: 1476,
    id: 2,
    description:
      "Counter-Strike: Global Offensive (CS:GO) расширяет границы ураганной командной игры, представленной ещё 19 лет назад. CS:GO включает в себя новые карты, персонажей, оружие и режимы игры, а также улучшает классическую составляющую CS (de_dust2 и т. п.).",
  },
  {
    image: "/game-covers/left4dead.jpg",
    title: "Left 4 dead",
    genres: ["Зомби", "Кооператив"],
    video: "https://youtu.be/-LFX9mf0WG8",
    price: 632,
    id: 3,
    description:
      "Новинка от Valve — создателей Counter-Strike, Half-Life и многих других игр — Left 4 Dead — это новая игра для ПК и Xbox 360, представляющая собой эпическую битву четверых «Выживших» с ордами бесчисленных зомби и ужасных мутантов «Зомби-боссов».",
  },
  {
    image: "/game-covers/gta_v.jpeg",
    title: "Grand Theft Auto V",
    genres: ["Открытый мир", "Экшен"],
    video: "https://www.youtube.com/embed/QkkoHAzjnUs",
    price: 789,
    id: 4,
    description:
      "Grand Theft Auto V для PC позволяет игрокам исследовать знаменитый мир Лос-Сантоса и округа Блэйн в разрешении до 4k и выше с частотой 60 кадров в секунду.",
  },
  {
    image: "/game-covers/dota-2.jpg",
    title: "Dota 2",
    video: "https://www.youtube.com/embed/6wlvYh0h63k",
    genres: ["MOBA", "Для нескольких игроков"],
    price: 0,
    id: 5,
    description:
      "Ежедневно миллионы игроков по всему миру сражаются от лица одного из более сотни героев Dota 2, и даже после тысячи часов в ней есть чему научиться. Благодаря регулярным обновлениям игра живёт своей жизнью: геймплей, возможности и герои постоянно преображаются",
  },
  {
    image: "/game-covers/assassins_creed_valhalla.png",
    title: "Assassin’s Creed Valhalla",
    genres: ["Паркур", "РПГ", "Открытый мир"],
    video: "https://www.youtube.com/embed/ssrNcwxALS4",
    price: 2863,
    id: 6,
    description:
      "Assassin’s Creed Valhalla — мультиплатформенная компьютерная игра в жанре action/RPG, разработанная студией Ubisoft Montreal под издательством компании Ubisoft. Является двенадцатой игрой в серии игр Assassin’s Creed.",
  },
  {
    image: "/game-covers/mafia.jpg",
    title: "Mafia 2",
    video: "https://www.youtube.com/embed/6wlvYh0h63k",
    genres: ["Экшен", "Открытый мир"],
    price: 419,
    id: 7,
    description:
      "Ежедневно миллионы игроков по всему миру сражаются от лица одного из более сотни героев Dota 2, и даже после тысячи часов в ней есть чему научиться. Благодаря регулярным обновлениям игра живёт своей жизнью: геймплей, возможности и герои постоянно преображаются",
  },
  {
    image: "/game-covers/stalker.jpg",
    title: "S.T.A.L.K.E.R: Тень чернобыля",
    video: "https://www.youtube.com/embed/6wlvYh0h63k",
    genres: ["Атмосферная", "Открытый мир"],
    price: 979,
    id: 8,
    description:
      'S.T.A.L.K.E.R.: Тень Чернобыля рассказывает о выживании в Зоне – крайне опасном месте, где нужно бояться не только радиации, аномалий и смертоносных существ, но и других "сталкеров", преследующих собственные цели.',
  },
  {
    image: "/game-covers/pubg.jpg",
    title: "PUBG",
    video: "https://www.youtube.com/embed/6wlvYh0h63k",
    genres: ["Экшен", "Открытый мир"],
    price: 0,
    id: 9,
    description:
      'S.T.A.L.K.E.R.: Тень Чернобыля рассказывает о выживании в Зоне – крайне опасном месте, где нужно бояться не только радиации, аномалий и смертоносных существ, но и других "сталкеров", преследующих собственные цели.',
  },
];

const HomePage = () => {
  return (
    <div className="home-page">
      {/* <CarouselBox/> */}
      {/* <Reclame/>  */}
      <div className="game-page">
        {GAMES.map((game) => (
          <GameItem game={game} key={game.id} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
