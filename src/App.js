import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Routes,
} from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./redux";
import Header from "./components/Header/Header";
import HomePage from "./pages/Home-Page/HomePage";
import GamePage from "./pages/GamePage/GamePage";
import OrderPage from "./pages/OrderPage/OrderPage";
import Register from "./pages/Register/Register";
import Login from "./pages/Login/Login";
import Footer from "./components/Footer/Footer";
import Profile from "./pages/Profile/Profile";
import Comments from "./components/Comments/Comments";
import HeaderImg from "./components/Header-Img/HeaderImg";
import Main from "./pages/Main/Main";

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Header />
          <Switch>
          {/* <Route exact path="/headerimg">
              <HeaderImg />
            </Route> */}
            <Route exact path="/order">
              <OrderPage />
            </Route>
            {/* <Route exact path="/app/:title">
              <GamePage />
            </Route> */}
            <Route exact path="/gamepage">
              <HomePage />
            </Route>
            <Route exact path="/register">
              <Register />
            </Route>
            <Route exact path="/login">
              <Login />
            </Route>
            <Route exact path="/profile">
              <Profile />
            </Route>
            <Route exact path="/">
              <Main />
            </Route>
          </Switch>
          <Footer />
        </div>
      </Router>
    </Provider>
  );
}

export default App;
