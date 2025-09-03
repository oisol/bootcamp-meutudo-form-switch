import React, { useState } from "react";
import { View, Pressable, Button } from "react-native";
import { StatusBar } from "expo-status-bar";
// components
import Form from "../../components/Form/Form";
import Logo from "../../components/Logo/Logo";

const Home = () => {
  const [turnForm, setTurnForm] = useState(false);

  // For activate form
  const handleToggle = () => {
    turnForm ? setTurnForm(false) : setTurnForm(true);
  }

  const handleSubmit = () => {
    alert("Form submitted :)");
    turnForm ? setTurnForm(false) : setTurnForm(true);
  }

  return (
    <View>
      {turnForm ?
        <Form
          title="Form"
          inputNamePlaceholder="Enter your name"
          inputPhonePlaceholder="Enter your phone"
          inputAdressPlaceholder="Enter your adress"
          buttonTitle="Submit"
          buttonOnPress={handleSubmit}
        />
        :
        <Logo
          title="Activate Form"
          buttonTitle="Activate"
          onPress={handleToggle}
        />
      }

      <StatusBar style="auto" />
    </View>
  )
};

export default Home;
