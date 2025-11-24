import React, { useRef } from "react";
import { BsInstagram } from "react-icons/bs";
import { AiOutlinePhone } from "react-icons/ai";
import { CgMail } from "react-icons/cg";
import { ImLocation } from "react-icons/im";
import { FaFacebookF } from "react-icons/fa";
import { AiFillYoutube } from "react-icons/ai";
import gps from "./footer-gps.png";
import phone from "./footer-phone.png";
import email from "./footer-e-mail.png";
import emailjs from "emailjs-com";
import "./Footer.css";

const Footer = () => {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_v3bkvws', 'template_ynxtaji', e.target, 'ZfmTb97VaChCOD8mr')
      .then((result) => {
          console.log(result.text);
      }, (error) => {
          console.log(error.text);
      });
      e.target.reset()
  };

  return (
    <footer>
      <div className="contact-adres">
        <form onSubmit={sendEmail} className="contact-form">
        <div className="footer">
          <div className="container-footer">
            <h2 className="container-footer__title">Контакты</h2>
            <div className="row100">
              <div className="col">
                <div className="inputBox">
                  <input type="text" name="name" required />
                  <span className="text">Введите Имя</span>
                  <span className="line"></span>
                </div>
              </div>

              <div className="col">
                <div className="inputBox">
                  <input type="text" name="surname" required />
                  <span className="text">Введите Фамилию</span>
                  <span className="line"></span>
                </div>
              </div>
            </div>

            <div className="row100">
              <div className="col">
                <div className="inputBox">
                  <input type="text" name="email" required />
                  <span className="text">Email</span>
                  <span className="line"></span>
                </div>
              </div>

              <div className="row100">
                <div className="col">
                  <div className="inputBox textarea">
                    <textarea required name="message"></textarea>
                    <span className="text">Введите Сообщение...</span>
                    <span className="line"></span>
                  </div>
                </div>
              </div>

              <div className="row100">
                <div className="col">
                  <input
                    type="submit"
                    value="Отправить"
                    className="form-btn footer-btn"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        </form>

        <div className="adres">
          <div className="footer-adres-text">
            <p className="footer-contact-descr">
              <img src={gps} className="footer-icon gps" />
              198 West 21th Street, Suite 721 New York NY 10016
            </p>

            <p className="footer-contact-descr">
              <img src={email} className="footer-icon email" />
              info@mail.com
            </p>

            <p className="footer-contact-descr">
              <img src={phone} className="footer-icon phone" />
              +123 456 7890
            </p>
          </div>
        </div>
      </div>

      <div className="social-network">
        <a
          className="social email"
          href="https://workspace.google.com/intl/en_ie/products/gmail/?utm_source=google&utm_medium=cpc&utm_campaign=emea-emeaot-all-en-dr-bkws-all-lv-trial-e-t4-1011339&utm_content=text-ad-none-none-DEV_c-CRE_569635436296-ADGP_Desk%2BTab%20%7C%20BKWS%20-%20EXA%20%7C%20Txt%20~%20Gmail%20~%20General-KWID_43700068735703059-aud-552913632437:kwd-11085284783-userloc_1009827&utm_term=KW_%D0%BF%D0%BE%D1%87%D1%82%D0%B0%20gmail-ST_%D0%BF%D0%BE%D1%87%D1%82%D0%B0%20gmail&gclid=CjwKCAjwxOCRBhA8EiwA0X8hi0YCld7aHGWyWZNONCh9Aikx5sStLAU-2JyqYio9QS6LWJbdnIT6sxoCvmsQAvD_BwE&gclsrc=aw.ds"
          target="_blank"
        >
          <CgMail size={30} />
        </a>
        <a
          className="social instagram"
          href="https://www.instagram.com/maarsssd/saved/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BsInstagram size={20} />
        </a>
        <a
          className="social facebook"
          href="https://ru-ru.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebookF size={20} />
        </a>
        <a
          className="social youtube"
          href="https://www.youtube.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AiFillYoutube size={20} />
        </a>
      </div>
    </footer>
  );
};
export default Footer;
