import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

import "../styles/Map.css";

function RecenterMap({ latitud, longitud }) {

    const map = useMap();

    useEffect(() => {

        if (latitud && longitud) {
            map.setView([latitud, longitud], 13);
        }

    }, [latitud, longitud, map]);

    return null;
}

function Map({ 
    latitud, longitud, setLatitud, setLongitud, 
    alias, fechaNacimiento, ciudad, comuna, 
    avatarUsuario, cambiarPagina
}) {

    useEffect(() => {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            setLatitud(position.coords.latitude);
            setLongitud(position.coords.longitude);
        }
    );
    }, []);

    {/* Used to test */}
    console.log(latitud);
    console.log(longitud);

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
        <div className="mapContainer">
            <h1 className="mapTitle">
                Mapa de mamás
            </h1>

            <span>Encuentra mamás cerca de ti</span>
            <br />
            <br />

            <div className="mapCard">
                <MapContainer
                    center={[
                        latitud || -33.4489,
                        longitud || -70.6693
                    ]}
                    zoom={13}
                    style={{
                        height: "300px",
                        width: "100%"
                    }}
                >

                    <RecenterMap
                        latitud={latitud}
                        longitud={longitud}
                    />

                    {
                        latitud && longitud && (
                            <>
                            <Marker position={[latitud, longitud]}>
                                <Popup>
                                    {/* Pasamos nombre de usuario e imagen al pin */} 
                                    <strong>{alias}, {edad} años</strong>
                                    <div>
                                        <span>{comuna}, </span>
                                        <span>{ciudad}</span>
                                    </div>

                                    <br />

                                    <img className="profileAvatar"
                                        src={avatarUsuario}
                                        alt="User Avatar"
                                        width="120"
                                    />
                                </Popup>
                            </Marker>

                            <Marker
                                position={[
                                    latitud + 0.002,
                                    longitud + 0.002
                                ]}
                            >
                                <Popup>
                                    <strong>Ana</strong>
                                    <br />
                                    Looking for mums nearby.
                                </Popup>
                            </Marker>
                        </>
                        )
                    }

                    <TileLayer
                        attribution='&copy; OpenStreetMap contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                </MapContainer>
            </div>

            <br />

            <button 
                className="mainButton"
                onClick={() => cambiarPagina("profile")}
            >
                Volver
            </button>

        </div>
    );
}

export default Map;