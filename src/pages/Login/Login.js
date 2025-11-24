import React, { useContext, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import { Context } from "../../context/Context";
import "./Login.css";


const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {dispatch, user} = useContext(Context)
  const [open, setOpen] = useState(false);

  const handleClose = (_event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };
  const handleLogin = async (e) => {
    e.preventDefault()
    dispatch({type: "LOGIN_START"})
    try{
      const res = await axios.post("http://localhost:3004/login/",{
        email,
        password
      })
      dispatch({type: "LOGIN_SUCCESS", payload: res.data.user});
      setOpen(true);
      setEmail("");
      setPassword("");
      window.location.assign('/homepage')
    }
    catch (error) {
      console.log(error);
      dispatch({type: "LOGIN_FAILURE"})
    }
  }

  return (
    <div className="login">
      <h3 className="login-title">Войти</h3>
      <form onSubmit={handleLogin}>
        <div className="form-block">
          <label>E-mail</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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

          <Link className="register-link" to="/register">
            <span>Ещё нет аккаунта?</span>
          </Link>

          <div className="register-btn">
            <button className="form-btn" type="submit">
              Войти
            </button>
          </div>
        </div>
        <Stack spacing={2} sx={{ width: '100%' }}>
      <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}>
        <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
          Вы успешно вошли!
        </Alert>
      </Snackbar>
    </Stack>
      </form>
    </div>
  );
};

export default Login;
