import React, { useState, useEffect } from "react";
import axios from "axios";
import { Form } from "react-bootstrap";
import "./Comments.css";

const fetchData = () => {
  return axios
    .get("http://localhost:3004/comments")
    .then((response) => response.data);
};

const Comments = (props) => {
  const [commentsDescr, setCommentsDescr] = useState("");
  const [comment, setComments] = useState([]);

  useEffect(() => {
    fetchData().then((data) => setComments(data));
  }, props.handleSubmitAbout);

  const handleSubmitComments = async (e) => {
    e.preventDefault();
    const res = await axios.post(`http://localhost:3004/comments`, {
      commentsDescrApi: commentsDescr,
    });
    setCommentsDescr("")
    return res;
  };

  return (
    <div className="comments">
      <form onSubmit={handleSubmitComments}>

        <div className="comments-block">
          <label className="label-comments">Введите коментарии</label>
          <input
          className="input-comments"
            type="text"
            value={commentsDescr}
            onChange={(e) => setCommentsDescr(e.target.value)}
            required
          />

          <div className="register-btn">
            <button className="form-btn" type="submit">
              Отправить
            </button>
          </div>
        </div>
      </form>

      {comment.map((comments) => {
        return (
          <div className="comments-show">
            <div
              className="comments-title-button"
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <p
                className="comments-user-name"
                style={{
                  fontSize: "18px",
                }}
              >
                {comments.commentsNameApi}
              </p>
              <div
                className="btn-like"
                style={{
                  marginRight: "55px",
                  alignItems: "center",
                }}
              ></div>
            </div>

            <p className="comments-descr"> - {comments.commentsDescrApi}</p>
            <div className="comments-line"></div>
          </div>
        );
      })}
    </div>
  );
};

export default Comments;
