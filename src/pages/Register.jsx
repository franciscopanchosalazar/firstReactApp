import "../styles/Auth.css";
import { useState } from "react";

function Register({ 
    cambiarPagina, alias, setAlias, 
    emailUsuario, setEmailUsuario,
    password, setPassword
    }) {
    return (
        <div className="mainContainer">
            <h1 className="mainTitle">Registro</h1>

            <input
                className="loginInput"
                type="text"
                placeholder="Tu nombre o alias"
                value={alias}
                onChange={(event) => setAlias(event.target.value)}
            />

            <br />

            <input
                className="loginInput"
                type="email"
                placeholder="Email"
                value={emailUsuario}
                onChange={(event) => setEmailUsuario(event.target.value)}
            />

            <br />

            <input
                className="loginInput"
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
            />

            <br />

            <button
                className="mainButton"
                onClick={() => cambiarPagina("create_profile")}
            >
                Crear cuenta
            </button>

            <br />
            <br />

            <button 
                className="mainButton"
                onClick={() => cambiarPagina("login")}
            >
                Volver
            </button>

        </div>
    );
}

export default Register;
