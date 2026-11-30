import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

function RecenterMap({ latitud, longitud }) {

    const map = useMap();

    useEffect(() => {

        if (latitud && longitud) {
            map.setView([latitud, longitud], 13);
        }

    }, [latitud, longitud, map]);

    return null;
}

function Map({ latitud, longitud, setLatitud, setLongitud, emailUsuario, avatarUsuario }) {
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

    return (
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
                                <strong>{emailUsuario}</strong>
                                <br />
                                <img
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
    );
}

export default Map;