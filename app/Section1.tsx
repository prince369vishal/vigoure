import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";

const { height } = Dimensions.get("window");

const Section1 = () => {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Welcome to My App</Text>
    </View>
  );
};

export default Section1;

const styles = StyleSheet.create({
  section: {
    height: height,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor:"gray"
  },
  title: {
    fontSize: 30,
    fontWeight: "900",
  },
});
