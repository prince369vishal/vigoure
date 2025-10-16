import React from "react";
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

const IMAGE_HEIGHT = 200;
const IMAGE_WIDTH_PERCENTAGE = 40;

const images = [
  "https://picsum.photos/400/300?1",
  "https://picsum.photos/400/300?2",
  "https://picsum.photos/400/300?3",
  "https://picsum.photos/400/300?4",
  "https://picsum.photos/400/300?5",
  "https://picsum.photos/400/300?6",
  "https://picsum.photos/400/300?7",
  "https://picsum.photos/400/300?8",
  "https://picsum.photos/400/300?9",
  "https://picsum.photos/400/300?10",
];

interface Section2Props {
  scrollY: Animated.Value;
}

const Section2: React.FC<Section2Props> = ({ scrollY }) => {
  return (
    <View style={styles.container}>
     

      {images.map((img, index) => (
        <View
          key={index}
          style={[
            styles.imageContainer,
            {
              alignSelf: index % 2 === 0 ? "flex-start" : "flex-end",
            },
          ]}
        >
          <Image
            source={{ uri: img }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
      ))}
    </View>
  );
};

export default Section2;

const styles = StyleSheet.create({
  container: {
    minHeight: height,
    paddingTop: 60,
    paddingBottom: 40,
  },
  headerSection: {
    height: height,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  backgroundText: {
    color: "white",
    fontSize: 60,
    fontWeight: "bold",
    opacity: 1,
  },
  imageContainer: {
    width: `${IMAGE_WIDTH_PERCENTAGE}%`,
    paddingHorizontal: 20,
    marginVertical: 20,
  },
  image: {
    width: "100%",
    height: IMAGE_HEIGHT,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
    borderWidth: 2,
    borderColor: "white",
  },
});
