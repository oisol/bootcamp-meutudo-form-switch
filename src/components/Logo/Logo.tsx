import { View, Pressable, Text } from "react-native";
import { styles } from "./LogoStyles";

interface LogoProps {
  title: string;
  buttonTitle: string;
  onPress: () => void;
}

const Logo = ({ title, buttonTitle, onPress }: LogoProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Pressable onPress={onPress} style={styles.button}>
        <Text style={styles.buttonText}>{buttonTitle}</Text>
      </Pressable>
    </View>
  )
};

export default Logo;
