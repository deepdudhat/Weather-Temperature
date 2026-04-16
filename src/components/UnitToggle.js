import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

const UnitToggle = ({ unit, toggle }) => {
     return (
          <TouchableOpacity style={styles.btn} onPress={toggle}>
               <Text style={styles.text}>
                    {unit === "metric" ? "°C" : "°F"}
               </Text>
          </TouchableOpacity>
     );
};

export default UnitToggle;

const styles = StyleSheet.create({
     btn: {
          backgroundColor: "#6c5ce7",
          padding: 10,
          borderRadius: 10,
          marginTop: 15,
          marginBottom: 15,
     },
     text: { color: "#fff", fontWeight: "bold" },
});