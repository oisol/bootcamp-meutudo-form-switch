import { Text, Pressable, TextInput, Button, View } from "react-native";
import { styles } from "./FormStyles";

interface FormProps {
  title?: string;
  inputNamePlaceholder: string;
  inputPhonePlaceholder: string;
  inputAdressPlaceholder: string;
  buttonTitle: string;
  buttonOnPress?: () => void;
};

const Form = ({
  title,
  inputNamePlaceholder,
  inputPhonePlaceholder,
  inputAdressPlaceholder,
  buttonTitle,
  buttonOnPress
}: FormProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Pressable style={styles.input_box}>
        <Text>Name</Text>
        <TextInput placeholder={inputNamePlaceholder} style={styles.input} />
      </Pressable>

      <Pressable style={styles.input_box}>
        <Text>Phone</Text>
        <TextInput placeholder={inputPhonePlaceholder} style={styles.input} keyboardType="number-pad" />
      </Pressable>

      <Pressable style={styles.input_box}>
        <Text>Adress</Text>
        <TextInput placeholder={inputAdressPlaceholder} style={styles.input} multiline={true} numberOfLines={5} />
      </Pressable>

      <Pressable style={styles.button} onPress={buttonOnPress}>
        <Text style={styles.buttonText}>{buttonTitle}</Text>
      </Pressable>
    </View>
  )
};

export default Form;
