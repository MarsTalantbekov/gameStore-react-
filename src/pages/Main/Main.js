import React from 'react';
import News from "../../components/News/News";
import Card from "../../components/Card/Card";
import Reviews from "../../components/Reviews/Reviews";
import Passing from '../../components/Passing/Passing';
import "./Main.css";
import Latest from '../../components/Latest/Latest';


const Main = () => {
    return (
        <div>
            <div className="header-home"></div>
            <Latest/>
            <News/>
            <Card/>
            <Reviews/>
            <Passing/>
        </div>
    );
};

export default Main;