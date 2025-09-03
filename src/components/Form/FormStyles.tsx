import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    display: "flex",
    width: "100%",
    height: "100%",
    margin: 0,
    gap: 20,
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#99AA99",
  },
  input_box: {
    width: "70%",
    gap: 8,
    // backgroundColor: "#AA0000",
  },
  input: {
    // backgroundColor: "#00f",
    borderWidth: 2,
    borderRadius: 8,
  },
  button: {
    backgroundColor: "#88CC88",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
