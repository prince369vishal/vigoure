import React, { useRef } from "react";
import { Animated, View } from "react-native";
import Section1 from "../Section1";
import Section2 from "../Section2";
import Section3 from "../Section3";
import SectionGray from "../SectionGray";

export default function App() {
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <View style={{ flex: 1 }}>
      <SectionGray />
      <Animated.ScrollView
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        style={{ zIndex: 1 }}
      >
        <Section1 />
        <Section2 scrollY={scrollY} />
        <Section3 />
      </Animated.ScrollView>
    </View>
  );
}
