import "../styles/Profile.css";

function Profile({ 
    cambiarPagina, avatarUsuario, setPaginaRetornoAvatar,
    emailUsuario, alias, fechaNacimiento,
    ciudad, comuna, descripcion }) 
{
    {/* All this lines are used to calculate age based on dob */}
    let edad = "";

    if (fechaNacimiento) {

        const hoy = new Date();
        const nacimiento = new Date(fechaNacimiento);

        edad = hoy.getFullYear() - nacimiento.getFullYear();

        const mesActual = hoy.getMonth();
        const mesNacimiento = nacimiento.getMonth();

        if (
            mesActual < mesNacimiento ||
            (
                mesActual === mesNacimiento &&
                hoy.getDate() < nacimiento.getDate()
            )
        ) {
            edad--;
        }
    }
    return (
        <div className="mainContainer">
            <div className="profileCard">
                <h1 className="mainTitle">Perfil</h1>
                
                {/* Displays the avatar in the profile */}
                <img
                    className="profileAvatar"
                    src={avatarUsuario}
                    alt="User Avatar"
                    width="120"
                    onClick={() => {
                        setPaginaRetornoAvatar("profile");
                        cambiarPagina("avatar");
                    }}
                />
                
                <h2 className="profileAlias">{alias}</h2> 
                <h3 className="profileEmail">{emailUsuario}</h3>
                
                <div className="profileDetails">
                    <span>{edad} años</span>
                    <span>{comuna}</span>
                    <span>{ciudad}</span>
                </div>

                <p className="profileDescription">{descripcion}</p>
                
                <br />
                <br />

                <button
                    className="mainButton"
                    onClick={() => cambiarPagina("create_profile")}
                >
                    Editar perfil
                </button>

                <br />
                <br />

                <button 
                    className="mainButton"
                    onClick={() => cambiarPagina("map")}
                >
                    Ir al mapa
                </button>

            </div>
        </div>
    );
}

export default Profile;
