import React from "react";
import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const Practice = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Button
          title="Click Me"
          color="orange"
          onPress={() => {
            Alert.alert("My title", "My description", [
              {
                onPress: () => {
                  console.log("Yes button clicking");
                },
                text: "Yes"
              },
              {
                onPress: () => {
                  console.log("No button clicking");
                },
                text: "No"
              }
            ]);
          }}
        />
        <Text
          numberOfLines={1}
          onPress={() => {
            console.log("Working fine");
          }}
        >
          Hello React native..!
        </Text>

        <TouchableWithoutFeedback
          onPress={() => {
            console.log("image is clicking...");
          }}
        >
          <Image
            style={styles.imageStyle}
            source={require("../assets/test.jpg")}
          />
        </TouchableWithoutFeedback>

        <TouchableOpacity
          onPress={() => {
            console.log("opacity image clicking");
          }}
        >
          <Image
            source={{
              uri: "https://fastly.picsum.photos/id/237/200/300.jpg?hmac=TmmQSbShHz9CdQm0NkEjx1Dyh_Y984R9LpNrpvH2D_U",
              width: 200,
              height: 300
            }}
          />
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default Practice;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
  },
  imageStyle: {
    width: 200,
    height: 200,
    borderRadius: 4,
    margin: 20
  }
});
