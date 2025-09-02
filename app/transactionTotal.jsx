import { Colors } from "@/constants/Colors";
import { Text, View } from "react-native";

export const TranscationTotal = () => {
  return (
    <View style={{ padding: 20 }}>
      <View
        style={{ backgroundColor: Colors.black, borderRadius: 10, padding: 20 }}
      >
        <View>
          <Text>Total</Text>
          <Text>{Currency.symbol}</Text>
        </View>
      </View>
    </View>
  );
};
