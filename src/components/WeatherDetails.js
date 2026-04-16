import React from "react";
import { View, Text, StyleSheet } from "react-native";

const DetailItem = ({ symbol, label, value }) => {
     return (
          <View style={styles.detailItem}>
               <View style={styles.detailIcon}>
                    <Text style={styles.symbol}>{symbol}</Text>
               </View>
               <Text style={styles.detailLabel}>{label}</Text>
               <Text style={styles.detailValue}>{value}</Text>
          </View>
     );
};

const WeatherDetails = ({ details }) => {
     return (
          <View style={styles.card}>
               <Text style={styles.title}>Today's Details</Text>
               <View style={styles.grid}>
                    {details.map((detail) => (
                         <DetailItem
                              key={detail.label}
                              symbol={detail.symbol}
                              label={detail.label}
                              value={detail.value}
                         />
                    ))}
               </View>
          </View>
     );
};

export default WeatherDetails;

const styles = StyleSheet.create({
     card: {
          borderRadius: 30,
          padding: 22,
          backgroundColor: "rgba(255, 255, 255, 0.10)",
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.26)",
          overflow: "hidden",
     },
     title: {
          fontSize: 20,
          fontWeight: "700",
          color: "#FFFFFF",
          marginBottom: 18,
     },
     grid: {
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          rowGap: 14,
     },
     detailItem: {
          width: "48%",
          borderRadius: 24,
          padding: 16,
          backgroundColor: "rgba(255, 255, 255, 0.08)",
     },
     detailIcon: {
          width: 42,
          height: 42,
          borderRadius: 14,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(255, 255, 255, 0.10)",
          marginBottom: 12,
     },
     symbol: {
          fontSize: 18,
     },
     detailLabel: {
          fontSize: 13,
          color: "rgba(255, 255, 255, 0.68)",
          marginBottom: 6,
     },
     detailValue: {
          fontSize: 18,
          fontWeight: "700",
          color: "#FFFFFF",
     },
});
