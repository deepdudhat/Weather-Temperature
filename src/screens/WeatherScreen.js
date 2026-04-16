import React, { useEffect, useMemo, useState } from "react";
import {
     View,
     Text,
     StyleSheet,
     ScrollView,
     ActivityIndicator,
     TouchableOpacity,
     Platform,
     PermissionsAndroid,
     Alert,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import TemperatureDisplay from "../components/TemperatureDisplay";
import WeatherDetails from "../components/WeatherDetails";

import { fetchWeatherByCity, fetchWeatherByCoords } from "../services/weatherService";
import { getCurrentLocation } from "../hooks/useLocation";

const FORECAST = [
     { day: "Thu", temp: "33°", symbol: "☀", tone: "#FFD166" },
     { day: "Fri", temp: "31°", symbol: "⛅", tone: "#F4B860" },
     { day: "Sat", temp: "30°", symbol: "☁", tone: "#C9D4F1" },
     { day: "Sun", temp: "34°", symbol: "☀", tone: "#FFD166" },
     { day: "Mon", temp: "32°", symbol: "⚡", tone: "#FFE082" },
];

const conditionToSymbol = (condition) => {
     const normalized = (condition || "").toLowerCase();

     if (normalized.includes("clear")) return "☀";
     if (normalized.includes("cloud")) return "☁";
     if (normalized.includes("rain")) return "🌧";
     if (normalized.includes("drizzle")) return "🌦";
     if (normalized.includes("thunder")) return "⚡";
     if (normalized.includes("snow")) return "❄";
     if (normalized.includes("mist") || normalized.includes("haze")) return "🌫";
     return "☁";
};

const DetailsFromWeather = ({ weather }) => {
     const humidity = weather?.main?.humidity;
     const windSpeed = weather?.wind?.speed; // meters/sec when using "metric"
     const visibilityMeters = weather?.visibility;

     const windKmH =
          typeof windSpeed === "number" ? Math.round(windSpeed * 3.6) : 12;
     const visibilityKm =
          typeof visibilityMeters === "number"
               ? (visibilityMeters / 1000).toFixed(1).replace(/\.0$/, "")
               : 8.4;

     return (
          <WeatherDetails
               details={[
                    { label: "Humidity", value: `${humidity ?? 58}%`, symbol: "💧" },
                    { label: "Wind", value: `${windKmH} km/h`, symbol: "🌬" },
                    // UV index isn't available from this endpoint; keep UI static
                    { label: "UV Index", value: "High", symbol: "🌞" },
                    { label: "Visibility", value: `${visibilityKm} km`, symbol: "👁" },
               ]}
          />
     );
};

const WeatherScreen = () => {
     const unit = "metric";
     const unitSuffix = unit === "metric" ? "°C" : "°F";

     const [city, setCity] = useState("");
     const [weather, setWeather] = useState(null);
     const [loading, setLoading] = useState(false);
     const [error, setError] = useState("");

     const [subtitle, setSubtitle] = useState("Near you");

     const formatTemp = (t) => {
          if (typeof t !== "number") return `--${unitSuffix}`;
          return `${Math.round(t)}${unitSuffix}`;
     };

     const requestLocationPermission = async () => {
          if (Platform.OS !== "android") return true;

          const fine = await PermissionsAndroid.request(
               PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
          );
          const coarse = await PermissionsAndroid.request(
               PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION
          );

          return (
               fine === PermissionsAndroid.RESULTS.GRANTED ||
               coarse === PermissionsAndroid.RESULTS.GRANTED
          );
     };

     const loadByCoords = async (lat, lon, nextSubtitle) => {
          setLoading(true);
          setError("");
          try {
               const data = await fetchWeatherByCoords(lat, lon, unit);
               setWeather(data);
               setSubtitle(nextSubtitle);
          } catch (e) {
               setError("Unable to load weather. Try again.");
          } finally {
               setLoading(false);
          }
     };

     const loadByCity = async (nextCity) => {
          const trimmed = (nextCity || "").trim();
          if (!trimmed) return;

          setLoading(true);
          setError("");
          try {
               const data = await fetchWeatherByCity(trimmed, unit);
               setWeather(data);
               setSubtitle(`Weather in ${trimmed}`);
          } catch (e) {
               setError("City not found. Try another city.");
          } finally {
               setLoading(false);
          }
     };

     const handleUseLocation = async () => {
          const ok = await requestLocationPermission();
          if (!ok) {
               setError("Location permission denied.");
               Alert.alert(
                    "Location Permission Required",
                    "Please allow location permission to fetch weather for your current location."
               );
               return;
          }
          try {
               const coords = await getCurrentLocation();
               await loadByCoords(coords.latitude, coords.longitude, "Near you");
          } catch (e) {
               setError("Could not get your location.");
               Alert.alert(
                    "Turn On Location",
                    "Your device location seems to be turned off. Please enable location services and try again."
               );
          }
     };

     useEffect(() => {
          // Try to load current location automatically once
          handleUseLocation();
          // eslint-disable-next-line react-hooks/exhaustive-deps
     }, []);

     const main = weather?.main;
     const firstCondition = weather?.weather?.[0];
     const condition = firstCondition?.main || "Sunny";
     const iconSymbol = conditionToSymbol(condition);

     const temp = main ? formatTemp(main.temp) : null;
     const feelsLike = main ? formatTemp(main.feels_like ?? main.temp) : null;
     const minMax = main ? `${formatTemp(main.temp_min)} / ${formatTemp(main.temp_max)}` : null;

     const summary = useMemo(() => {
          if (!weather) return "Premium weather experience with static UI.";
          return "Real-time temperature from your location or search.";
     }, [weather]);

     return (
          <LinearGradient
               colors={["#0F1B4C", "#256DFF", "#66D9FF"]}
               start={{ x: 0.1, y: 0 }}
               end={{ x: 0.95, y: 1 }}
               style={styles.container}
          >
               <View style={styles.glowOne} />
               <View style={styles.glowTwo} />
               <ScrollView
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
               >
                    <View style={styles.topSection}>
                         <View style={styles.headerPill}>
                              <Text style={styles.headerPillText}>Premium Weather</Text>
                         </View>

                         <View style={styles.searchBox}>
                              <SearchBar
                                   city={city}
                                   setCity={setCity}
                                   onSearch={() => loadByCity(city)}
                              />
                              <TouchableOpacity
                                   style={styles.locationBtn}
                                   onPress={handleUseLocation}
                                   disabled={loading}
                              >
                                   <Text style={styles.locationBtnText}>
                                        {loading ? "Loading..." : "Use my location"}
                                   </Text>
                              </TouchableOpacity>
                         </View>

                         {error ? (
                              <View style={styles.errorBox}>
                                   <Text style={styles.errorText}>{error}</Text>
                              </View>
                         ) : null}

                         {loading && !weather ? (
                              <ActivityIndicator size="large" color="#FFFFFF" style={styles.loading} />
                         ) : null}

                         {weather ? (
                              <WeatherCard
                                   city={weather?.name || "Ahmedabad"}
                                   condition={condition}
                                   minMax={minMax || "28°C / 35°C"}
                                   iconSymbol={iconSymbol}
                                   subtitle={subtitle}
                              />
                         ) : null}
                    </View>

                    {weather ? (
                         <TemperatureDisplay
                              temperature={temp}
                              feelsLike={feelsLike}
                              summary={summary}
                         />
                    ) : null}

                    <View style={styles.forecastSection}>
                         <Text style={styles.sectionTitle}>5-Day Forecast</Text>
                         <ScrollView
                              horizontal
                              showsHorizontalScrollIndicator={false}
                              contentContainerStyle={styles.forecastList}
                         >
                              {FORECAST.map((item) => (
                                   <View key={item.day} style={styles.forecastCard}>
                                        <Text style={styles.forecastDay}>{item.day}</Text>
                                        <Text
                                             style={[
                                                  styles.forecastSymbol,
                                                  { color: item.tone },
                                             ]}
                                        >
                                             {item.symbol}
                                        </Text>
                                        <Text style={styles.forecastTemp}>{item.temp}</Text>
                                        <Text style={styles.forecastMeta}>Clear</Text>
                                   </View>
                              ))}
                         </ScrollView>
                    </View>

                    {weather ? <DetailsFromWeather weather={weather} /> : null}
               </ScrollView>
          </LinearGradient>
     );
};

export default WeatherScreen;

const styles = StyleSheet.create({
     container: {
          flex: 1,
     },
     glowOne: {
          position: "absolute",
          top: -80,
          right: -50,
          width: 220,
          height: 220,
          borderRadius: 110,
          backgroundColor: "rgba(255, 255, 255, 0.14)",
     },
     glowTwo: {
          position: "absolute",
          bottom: 120,
          left: -70,
          width: 180,
          height: 180,
          borderRadius: 90,
          backgroundColor: "rgba(255, 255, 255, 0.08)",
     },
     content: {
          flexGrow: 1,
          paddingHorizontal: 20,
          paddingTop: 32,
          paddingBottom: 40,
     },
     topSection: {
          alignItems: "center",
     },
     searchBox: {
          width: "100%",
          marginBottom: 14,
          gap: 12,
     },
     locationBtn: {
          marginTop: 10,
          paddingVertical: 14,
          paddingHorizontal: 16,
          borderRadius: 18,
          backgroundColor: "rgba(255, 255, 255, 0.12)",
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.24)",
          alignItems: "center",
     },
     locationBtnText: {
          color: "#FFFFFF",
          fontWeight: "700",
          fontSize: 14,
     },
     errorBox: {
          width: "100%",
          padding: 14,
          borderRadius: 18,
          backgroundColor: "rgba(255, 80, 80, 0.14)",
          borderWidth: 1,
          borderColor: "rgba(255, 80, 80, 0.28)",
          marginTop: 8,
     },
     errorText: {
          color: "#FFFFFF",
          fontWeight: "600",
          textAlign: "center",
     },
     loading: {
          marginTop: 10,
     },
     headerPill: {
          paddingVertical: 8,
          paddingHorizontal: 14,
          borderRadius: 999,
          backgroundColor: "rgba(255, 255, 255, 0.14)",
          marginBottom: 18,
     },
     headerPillText: {
          fontSize: 13,
          fontWeight: "600",
          color: "rgba(255, 255, 255, 0.88)",
          letterSpacing: 0.4,
     },
     forecastSection: {
          marginTop: 6,
          marginBottom: 24,
     },
     sectionTitle: {
          fontSize: 20,
          fontWeight: "700",
          color: "#FFFFFF",
          marginBottom: 16,
     },
     forecastList: {
          paddingRight: 8,
     },
     forecastCard: {
          width: 104,
          marginRight: 12,
          borderRadius: 26,
          paddingVertical: 18,
          paddingHorizontal: 14,
          alignItems: "center",
          backgroundColor: "rgba(255, 255, 255, 0.10)",
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.28)",
          overflow: "hidden",
     },
     forecastDay: {
          fontSize: 15,
          fontWeight: "600",
          color: "rgba(255, 255, 255, 0.78)",
          marginBottom: 10,
     },
     forecastSymbol: {
          fontSize: 28,
     },
     forecastTemp: {
          fontSize: 18,
          fontWeight: "700",
          color: "#FFFFFF",
          marginTop: 12,
     },
     forecastMeta: {
          marginTop: 6,
          fontSize: 12,
          color: "rgba(255, 255, 255, 0.66)",
     },
});