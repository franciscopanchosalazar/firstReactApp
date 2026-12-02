import { useEffect, useState } from "react";
import defaultAvatar from "../assets/avatars/blank_avatar.jpg";

function CreateProfile({ 
    avatarUsuario, cambiarPagina, 
    setPaginaRetornoAvatar, setAvatarUsuario,
    alias, setAlias, 
    fechaNacimiento, setFechaNacimiento, 
    ciudad, setCiudad,
    comuna, setComuna, 
    descripcion, setDescripcion,
    perfilCreado, setPerfilCreado
}) {

    useEffect(() => {
        setAvatarUsuario((avatarActual) =>
            avatarActual || defaultAvatar
        );
    }, []);
    
    return (
        <div className="mainContainer">
            <h1 className="mainTitle">
                {perfilCreado ? "Editar perfil" : "Crear perfil"}   
            </h1>

            <img
                src={avatarUsuario}
                alt="Avatar seleccionado"
                width="120"
                onClick={() => {
                    setPaginaRetornoAvatar("create_profile");
                    cambiarPagina("avatar");
                }}
            />
     
            <br />
            <br />
            
            <input
                className="loginInput"
                type="text"
                placeholder="Alias"
                value={alias}
                onChange={(event) => setAlias(event.target.value)}
            />

            <label>Fecha de nacimiento</label>
            <input 
                className="loginInput"
                type="date"
                value={fechaNacimiento}
                onChange={(event) => setFechaNacimiento(event.target.value)}
            />

            <input
                className="loginInput"
                type="text"
                placeholder="Ciudad"
                value={ciudad}
                onChange={(event) => setCiudad(event.target.value)}
            />

            <input
                className="loginInput"
                type="text"
                placeholder="Comuna"
                value={comuna}
                onChange={(event) => setComuna(event.target.value)}
            />

            <textarea 
                className="loginInput"
                maxLength={200}
                placeholder="Cuéntanos un poco sobre ti..."
                value={descripcion}
                onChange={(event) => setDescripcion(event.target.value)}
            />

            <button 
                className="mainButton"
                onClick={() => {
                    cambiarPagina("profile");
                    setPerfilCreado(true);
                }}
            >
                {perfilCreado ? "Guardar cambios" : "Crear perfil"}
            </button>

        </div>
    );
}

export default CreateProfile;
