import React, { useContext, useState } from "react";
import { Card, Container } from "react-bootstrap";
import { Context } from "../../context/Context";
import { CgMail } from "react-icons/cg";
import axios from "axios";
import "./Profile.css";

const Profile = () => {
  const { dispatch, user } = useContext(Context);
  const [username, setUsername] = useState(user.username);
  const [password, setPassword] = useState("");

  const [edit, editMode] = useState(false);

  const handleEditMode = () => {
    editMode(true);
    // setUsername(user.username);
  };

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    localStorage.clear("user", JSON.stringify(user));
    window.location.assign("/homepage")
  };

  const handleUpdate = async () => {
    try {
      const res = await axios.put(`http://localhost:3004/users/${user.id}`, {
        password,
        email: user.email,
        username,
      });
      dispatch({ type: "USER_UPDATE", payload: res.data.user });
      // localStorage.setItem("user", JSON.stringify(user));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="profile">
      <h3 className="profile__title">Пользователь: {user.username}</h3>
        <h4 className="user login-profile">Логин: {user.username}</h4>
      <span className="user profile-email">E-mail: {user.email}</span>

      <div className="profile__change-btn">
        <button className="form-btn" type="submit" onClick={handleLogout}>
          Выйти
        </button>
      </div>
    </div>
  );
};

export default Profile;
