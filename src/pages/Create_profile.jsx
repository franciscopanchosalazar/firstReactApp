import { useEffect, useState } from "react";
import defaultAvatar from "../assets/avatars/blank_avatar.jpg";

function CreateProfile({ avatarUsuario, cambiarPagina, setPaginaRetornoAvatar, setAvatarUsuario }) {
    const [nombreUsuario, setNombreUsuario] = useState("");
    const [fechaNacimiento, setFechaNacimiento] = useState("");
    const [descripcion, setDescripcion] = useState("");

    useEffect(() => {
        setAvatarUsuario((avatarActual) =>
            avatarActual || defaultAvatar
        );
    }, []);
    
    return (
        <div className="mainContainer">
            <h1 className="mainTitle">Crear perfil</h1>

            <img
                src={avatarUsuario}
                alt="Avatar seleccionado"
                width="120"
                onClick={() => {
                    setPaginaRetornoAvatar("create_profile");
                    cambiarPagina("avatar");
                }}
            />

            <input className="loginInput"
                type="date"
                value={fechaNacimiento}
                onChange={(event) => setFechaNacimiento(event.target.value)}
            />

            <textarea className="loginInput"
                maxLength={200}
                placeholder="Cuéntanos un poco sobre ti..."
                value={descripcion}
                onChange={(event) => setDescripcion(event.target.value)}
            />

        </div>
    );
}

export default CreateProfile;
