import { Link } from "react-router-dom";
import { useState } from 'react'
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

export default function Register({ handleRegistration }) {
    const [data, setData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setData(previousData => ({
            ...previousData,
            [name]: value,
        }));
    }

    const handleSubmit = event => {
        event.preventDefault();
        handleRegistration(data);
    }

    return(
        <div className="page__content">
            <Header />

            <form
                className="login__form"
                name="login-form"
                id="user-login-form"
                noValidate
                onSubmit={handleSubmit}
            >
                <h1 className="login__form-title">Sign up</h1>

                { 
                    //Email Field
                }
                <label className="login__form-field" htmlFor="user-email">
                    <input
                        className="login__form-input login__form-input_type_email"
                        id="user-email"
                        name="email"
                        type="email"
                        required
                        maxLength="30"
                        minLength="1"
                        placeholder="E-mail"
                        value={data.email}
                        onChange={handleChange}
                    />
                    <span className="popup__input-error place-email-input-error" id="card-name-error"></span>
                </label>

                { 
                    //Password Field
                }
                <label className="login__form-field" htmlFor="user-password">
                    <input
                        className="login__form-input login__form-input_type_password"
                        id="user-password"
                        name="password"
                        type="password"
                        required
                        maxLength="30"
                        minLength="1"
                        placeholder="Password"
                        value={data.password}
                        onChange={handleChange}
                    />
                    <span className="popup__input-error place-email-input-error" id="card-name-error"></span>
                </label>

                <button className="button login__form-button" type="submit">Sign up</button>

                <Link className="form__link" to="/signin" replace>
                    Already a member? Sign in here!
                </Link>
            </form>

            <Footer />
        </div>
    );
}