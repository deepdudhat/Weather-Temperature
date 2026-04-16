import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

const SearchBar = ({ city, setCity, onSearch }) => {
     return (
          <View style={styles.row}>
               <TextInput
                    placeholder="Enter city"
                    value={city}
                    onChangeText={setCity}
                    style={styles.input}
                    placeholderTextColor="rgba(255, 255, 255, 0.7)"
               />

               <TouchableOpacity style={styles.btn} onPress={onSearch}>
                    <Text style={styles.btnText}>Search</Text>
               </TouchableOpacity>
          </View>
     );
};

export default SearchBar;

const styles = StyleSheet.create({
     row: { flexDirection: "row" },
     input: {
          flex: 1,
          backgroundColor: "rgba(255, 255, 255, 0.12)",
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.22)",
          borderRadius: 12,
          padding: 12,
          color: "#FFFFFF",
     },
     btn: {
          backgroundColor: "rgba(255, 255, 255, 0.12)",
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.24)",
          padding: 12,
          marginLeft: 10,
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
     },
     btnText: {
          color: "#FFFFFF",
          fontWeight: "700",
          fontSize: 14,
     },
});