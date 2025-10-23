import { GoogleMap, LoadScript, DirectionsRenderer } from '@react-google-maps/api';
import Autocomplete from 'react-google-autocomplete';
import { useState } from 'react';

const containerStyle = {
    width: '100%',
    height: 'calc(100vh - 120px)',
};

export default function Map() {
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [directions, setDirections] = useState(null);
    const [info, setInfo] = useState(null);


    const handleRoute = () => {

        //if (!origin || !destination) return;
        console.log('clicked 1');

        const directionsService = new window.google.maps.DirectionsService();
        directionsService.route(
            {
                origin,
                destination,
                travelMode: window.google.maps.TravelMode.DRIVING,
            },
            (result, status) => {
                if (status === 'OK') {
                    setDirections(result);

                    const leg = result.routes[0].legs[0];
                    setInfo({
                        distance: leg.distance.text,
                        duration: leg.duration.text,
                    });

                } else {
                    console.error('მარშრუტის შეცდომა:', status);
                }
            }
        );
    };

    return (
        <LoadScript
            googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
            libraries={['places']} // აუცილებელია Autocomplete-სთვის
        >
            <div
                style={{
                    padding: '10px',
                    background: '#f0f0f0',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}

            >
                <Autocomplete
                    onPlaceSelected={(place) => {
                        console.log('არჩეული საწყისი წერტილი:', place);
                        if (place?.formatted_address) {
                            setOrigin({
                                lat: place.geometry.location.lat(),
                                lng: place.geometry.location.lng(),
                            });
                        }
                    }}
                    options={{
                        types: ['(cities)'],
                        fields: ['formatted_address', 'geometry'],
                    }}
                    placeholder="საწყისი"
                    defaultValue="თბილისი, საქართველო"
                    style={{
                        width: 'min(90vw, 250px)',
                        padding: '8px',
                        fontSize: '16px',
                    }}

                />
                <Autocomplete                    
                    onPlaceSelected={(place) => {
                        console.log('არჩეული დანიშნულება:', place);
                        if (place?.formatted_address) {
                            setDestination({
                                lat: place.geometry.location.lat(),
                                lng: place.geometry.location.lng(),

                            }); // ეს უნდა იყოს setDestination
                        }
                    }}
                    options={{
                        types: ['(cities)'],
                        fields: ['formatted_address', 'geometry'],
                    }}
                    placeholder="საბოლოო"
                    defaultValue="ბათუმი, საქართველო"
                    style={{
                        width: 'min(90vw, 250px)',
                        padding: '8px',
                        fontSize: '16px',
                    }}

                />
                <button
                    onClick={handleRoute}
                    style={{
                        padding: '10px 20px',
                        fontSize: '16px',
                        cursor: 'pointer',
                        borderRadius: '6px',
                        backgroundColor: '#007bff',
                        color: '#fff',
                        border: 'none',
                    }}

                >
                    მარშრუტის ნახვა
                </button>

                {info && (
                    <div style={{ marginTop: '10px', fontSize: '16px' }}>
                        მანძილი: <strong>{info.distance}</strong> | დრო: <strong>{info.duration}</strong>
                    </div>
                )}


            </div>

            <GoogleMap
                mapContainerStyle={containerStyle}
                center={{ lat: 41.7151, lng: 44.8271 }}
                zoom={7}
            >
                {directions && <DirectionsRenderer directions={directions} />}
            </GoogleMap>
        </LoadScript>
    );
}