import React from "react";
import { View, Text, StyleSheet } from "react-native";

const WeatherCard = ({ city, condition, minMax, iconSymbol, subtitle }) => {
     return (
          <View style={styles.card}>
               <View style={styles.topRow}>
                    <View>
                         <Text style={styles.city}>{city}</Text>
                         <Text style={styles.subtitle}>{subtitle}</Text>
                    </View>
                    <View style={styles.iconWrap}>
                         <Text style={styles.icon}>{iconSymbol}</Text>
                    </View>
               </View>
               <Text style={styles.condition}>{condition}</Text>
               <Text style={styles.minMax}>H:{minMax.split(" / ")[1]}  L:{minMax.split(" / ")[0]}</Text>
          </View>
     );
};

export default WeatherCard;

const styles = StyleSheet.create({
     card: {
          width: "100%",
          paddingVertical: 20,
          paddingHorizontal: 22,
          borderRadius: 30,
          backgroundColor: "rgba(255, 255, 255, 0.12)",
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.30)",
          overflow: "hidden",
     },
     topRow: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 22,
     },
     iconWrap: {
          width: 68,
          height: 68,
          borderRadius: 22,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(255, 255, 255, 0.14)",
     },
     city: {
          fontSize: 28,
          fontWeight: "700",
          color: "#FFFFFF",
          marginBottom: 4,
     },
     subtitle: {
          fontSize: 14,
          color: "rgba(255, 255, 255, 0.7)",
     },
     icon: {
          fontSize: 32,
     },
     condition: {
          fontSize: 22,
          fontWeight: "700",
          color: "#FFFFFF",
          marginBottom: 10,
     },
     minMax: {
          fontSize: 15,
          fontWeight: "500",
          color: "rgba(255, 255, 255, 0.8)",
     },
});