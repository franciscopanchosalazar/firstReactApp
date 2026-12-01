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
  const [paginaActual, setPaginaActual] = useState("login");
  const [emailUsuario, setEmailUsuario] = useState("");
  const [avatarUsuario, setAvatarUsuario] = useState("");
  const [paginaRetornoAvatar, setPaginaRetornoAvatar] = useState("profile");
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [edadUsuario, setEdadUsuario] = useState("");
  const [descripcionUsuario, setDescripcionUsuario] = useState("");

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
      <Register cambiarPagina={setPaginaActual} />
    )}

    {/* if paginaActual = profile, pass 3 arguments to the Profile function (in Profile.jsx) */}
    {paginaActual === "profile" && (
      <Profile 
      emailUsuario={emailUsuario}
      avatarUsuario={avatarUsuario}
      cambiarPagina={setPaginaActual}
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
        emailUsuario={emailUsuario}
        avatarUsuario={avatarUsuario}
      />
    )}

    {paginaActual === "create_profile" && (
        <CreateProfile
          avatarUsuario={avatarUsuario}
          cambiarPagina={setPaginaActual}
          setPaginaRetornoAvatar={setPaginaRetornoAvatar}
          setAvatarUsuario={setAvatarUsuario}
        />
    )}

  </div>
);
}

export default App;
