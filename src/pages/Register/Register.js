import React, { useState, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import { Context } from "../../context/Context";
import "./register.css";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const Register = () => {
  const [open, setOpen] = useState(false);

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  const { user } = useContext(Context);
  const [email, setEmail] = useState("");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:3004/register/", {
      email,
      username: login,
      password,
    });
    setOpen(true);
    setEmail("");
    setPassword("");
    setLogin("");
  };

  return (
    <div className="register">
      <h3 className="register-title">Регистрация</h3>
      <form onSubmit={handleRegister}>
        <div className="form-block">
          <label>E-mail</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="text"
            required
          />

          <label>Логин</label>
          <input
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            type="text"
            required
          />

          <label>Пароль</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
          />

          <Link className="register-link login" to="/login">
            <span>Уже есть аккаунта?</span>
          </Link>
          <p className="register-alert">E-mail должен содержать "@"</p>
          <div className="register-btn">
            <button className="form-btn" type="submit">
              Зарегистрироваться
            </button>
          </div>
        </div>
        <Stack spacing={2} sx={{ width: "100%" }}>
          <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}>
            <Alert
              onClose={handleClose}
              severity="success"
              sx={{ width: "100%" }}
            >
              Вы успешно зарегистрировались!
            </Alert>
          </Snackbar>
        </Stack>
      </form>
    </div>
  );
};

export default Register;
