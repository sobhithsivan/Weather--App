import React, { useState } from "react";

function Home() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");

    const apiKey = "ce737b1ddef1527f91cff47ec761f396"; 

    const getWeather = async () => {
        if (!city) {
            setError("Please enter a city name");
            setWeather(null);
            return;
        }

        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
            );
            const data = await response.json();

            if (data.cod === "404") {
                setError("City not found 😕");
                setWeather(null);
            } else {
                setWeather(data);
                setError("");
            }
        } catch (err) {
            setError("Error fetching data");
            setWeather(null);
        }
    };

    const formatTime = (timestamp) => {
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString();
    };

    return (
        <div style={styles.app}>
            <div style={styles.container}>
                <h1 style={styles.title}> Weather App</h1>

                <div style={styles.inputContainer}>
                    <input type="text" placeholder="Enter city name..."
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        style={styles.input}
                    />
                    <button onClick={getWeather} style={styles.button}>
                        Get Weather
                    </button>
                </div>

                {error && <p style={styles.error}>{error}</p>}

                {weather && (
                    <div style={styles.card}>
                        <h2 style={styles.cityName}>
                            {weather.name}, {weather.sys.country}
                        </h2>
                        <h3 style={styles.temp}>{weather.main.temp}°C</h3>
                        <p> Condition: {weather.weather[0].description}</p>
                        <p> Humidity: {weather.main.humidity}%</p>
                        <p> Wind Speed: {weather.wind.speed} m/s</p>
                        <p> Sunrise: {formatTime(weather.sys.sunrise)}</p>
                        <p> Sunset: {formatTime(weather.sys.sunset)}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    app: {
        background:
            "linear-gradient(to right, #74ebd5, #ACB6E5)",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
    },
    container: {
        backgroundColor: "rgba(255,255,255,0.9)",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
        textAlign: "center",
        width: "350px",
    },
    title: {
        color: "#333",
        marginBottom: "20px",
    },
    inputContainer: {
        display: "flex",
        justifyContent: "center",
        marginBottom: "15px",
    },
    input: {
        padding: "10px",
        width: "65%",
        borderRadius: "8px 0 0 8px",
        border: "1px solid #ccc",
        outline: "none",
    },
    button: {
        padding: "10px 15px",
        border: "none",
        backgroundColor: "#ff4b5c",
        color: "white",
        fontWeight: "bold",
        borderRadius: "0 8px 8px 0",
        cursor: "pointer",
    },
    error: {
        color: "red",
        fontWeight: "bold",
    },
    card: {
        background:
            "linear-gradient(to bottom right, #f9d423, #ff4e50)",
        color: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 6px 12px rgba(0,0,0,0.3)",
    },
    cityName: {
        margin: "0",
    },
    temp: {
        fontSize: "2.5em",
        margin: "10px 0",
    },
};

export default Home;
