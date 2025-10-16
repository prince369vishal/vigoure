import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";

const { height } = Dimensions.get("window");

const SectionGray: React.FC = () => {
  return (
    <View style={styles.fixedGraySection}>
      <Text style={styles.grayText}>VISHAL</Text>
    </View>
  );
};

export default SectionGray;

const styles = StyleSheet.create({
  fixedGraySection: {
    position: "absolute",
    top: 0,
    left: 0,
    height: height,
    width: "100%",
    backgroundColor: "#808080", 
    justifyContent: "center",
    alignItems: "center",
    zIndex: 0, 
  },
  grayText: {
    color: "white",
    fontSize: 48,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

});
