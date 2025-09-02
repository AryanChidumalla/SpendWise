import { Colors } from "@/constants/Colors";
import { FontStyles } from "@/constants/Fonts";
import { Image, Text, View } from "react-native";

export const Header = () => {
  return (
    <View
      style={{
        flexDirection: "row",
        padding: 20,
        gap: 10,
        alignItems: "center",
      }}
    >
      <View>
        <Image
          source={require("../assets/images/profileIcon.png")}
          style={{ width: 36, height: 36 }}
        />
      </View>
      <View>
        <Text style={[FontStyles.smallRegular, { color: Colors.black }]}>
          Welcome!
        </Text>
        <Text style={[FontStyles.smallBold, { color: Colors.black }]}>
          Guest
        </Text>
      </View>
    </View>
  );
};
