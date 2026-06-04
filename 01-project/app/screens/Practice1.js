import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Practice1() {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <View
        style={{
          backgroundColor: "green",
          width: 100,
          height: 100,
          position: "absolute",
          top: 10,
          left: 10
        }}
      />
      <View style={{ backgroundColor: "tomato", width: 100, height: 100 }} />
      <View style={{ backgroundColor: "yellow", width: 100, height: 100 }} />
    </View>
  );
}

{
  /* <SafeAreaProvider>
      <SafeAreaView>
        <View style={{ flex: 1, backgroundColor: "red" }}></View>
      </SafeAreaView>
    </SafeAreaProvider> */
}
