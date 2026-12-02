import { useState } from "react";

// Here we import the functions from the different pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateProfile from "./pages/Create_profile";
import Profile from "./pages/Profile";
import Avatar from "./pages/Avatar";
import Map from "./pages/Map";

// const [currentValue, modifierFunction] = createTheFunction("passedValue")
function App() {
  // Global states accesible from any other page when passed as promps
  const [paginaActual, setPaginaActual] = useState("login");
  const [paginaRetornoAvatar, setPaginaRetornoAvatar] = useState("profile");
  const [perfilCreado, setPerfilCreado] = useState(false);

  const [emailUsuario, setEmailUsuario] = useState("");
  const [password, setPassword] = useState("");

  const [avatarUsuario, setAvatarUsuario] = useState("");
  const [alias, setAlias] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [comuna, setComuna] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [edadUsuario, setEdadUsuario] = useState("");

  // Manages the map location
  const [latitud, setLatitud] = useState(null);
  const [longitud, setLongitud] = useState(null);


return (
  <div>
    {/* if paginaActual = login, pass the 3 arguments to the Login function (in Login.jsx) */}
    {paginaActual === "login" && (
      <Login 
        cambiarPagina={setPaginaActual}
        setEmailUsuario={setEmailUsuario} 
      />
    )}

    {/* if paginaActual = register, pass cambiarPagina to the Register function (in Register.jsx) */}
    {paginaActual === "register" && (
      <Register 
      cambiarPagina={setPaginaActual} 
      alias={alias}
      setAlias={setAlias}
      emailUsuario={emailUsuario}    
      setEmailUsuario={setEmailUsuario} 
      password={password}
      setPassword={setPassword}
      />
    )}

    {/* if paginaActual = profile, pass 3 arguments to the Profile function (in Profile.jsx) */}
    {paginaActual === "profile" && (
      <Profile 
      cambiarPagina={setPaginaActual}
      avatarUsuario={avatarUsuario}
      setPaginaRetornoAvatar={setPaginaRetornoAvatar}
      emailUsuario={emailUsuario}
      alias={alias}
      fechaNacimiento={fechaNacimiento}
      ciudad={ciudad}
      comuna={comuna}
      descripcion={descripcion}
      />
    )}

    {/* if paginaActual = avatar, pass 3 arguments to the Avatar function (in Avatar.jsx) */}
    {paginaActual === "avatar" && (
      <Avatar 
        avatarUsuario={avatarUsuario}
        setAvatarUsuario={setAvatarUsuario} 
        cambiarPagina={setPaginaActual}
        PaginaRetornoAvatar={paginaRetornoAvatar}
      />
    )}

    {paginaActual === "map" && (
      <Map
        latitud={latitud}
        longitud={longitud}
        setLatitud={setLatitud}
        setLongitud={setLongitud}
        alias={alias}
        fechaNacimiento={fechaNacimiento}
        avatarUsuario={avatarUsuario}
        ciudad={ciudad}
        comuna={comuna}
        cambiarPagina={setPaginaActual}
      />
    )}

    {paginaActual === "create_profile" && (
        <CreateProfile
          avatarUsuario={avatarUsuario}
          cambiarPagina={setPaginaActual}
          setPaginaRetornoAvatar={setPaginaRetornoAvatar}
          setAvatarUsuario={setAvatarUsuario}

          alias={alias}
          setAlias={setAlias}

          fechaNacimiento={fechaNacimiento}
          setFechaNacimiento={setFechaNacimiento}
          
          ciudad={ciudad}
          setCiudad={setCiudad}

          comuna={comuna}
          setComuna={setComuna}

          descripcion={descripcion}
          setDescripcion={setDescripcion}

          perfilCreado={perfilCreado} 
          setPerfilCreado={setPerfilCreado}
        />
    )}

  </div>
);
}

export default App;
