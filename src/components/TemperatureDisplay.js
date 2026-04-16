import React from "react";
import { View, Text, StyleSheet } from "react-native";

const TemperatureDisplay = ({ temperature, feelsLike, summary }) => {
     return (
          <View style={styles.wrapper}>
               <Text style={styles.temperature}>{temperature}</Text>
               <Text style={styles.feelsLike}>Feels like {feelsLike}</Text>
               <Text style={styles.summary}>{summary}</Text>
          </View>
     );
};

export default TemperatureDisplay;

const styles = StyleSheet.create({
     wrapper: {
          alignItems: "center",
          paddingVertical: 28,
     },
     temperature: {
          fontSize: 96,
          lineHeight: 102,
          fontWeight: "200",
          color: "#FFFFFF",
          letterSpacing: -4,
     },
     feelsLike: {
          marginTop: 6,
          fontSize: 16,
          fontWeight: "500",
          color: "rgba(255, 255, 255, 0.78)",
     },
     summary: {
          marginTop: 10,
          fontSize: 15,
          lineHeight: 22,
          textAlign: "center",
          color: "rgba(255, 255, 255, 0.72)",
          maxWidth: 260,
     },
});
