import { COLOR } from "@/app/constans/color";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FC } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  btnBack?: boolean;
}

const Header: FC<Props> = ({ btnBack = false }) => {
  const router = useRouter();

  return (
    <View style={styles.header}>
      {btnBack && (
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLOR.active} />
        </TouchableOpacity>
      )}

      <Text style={styles.title}>Recipe-App</Text>

      {/* Spacer */}
      <View style={styles.spacer} />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 5,
    color: COLOR.primary,
  },

  spacer: {
    width: 24,
  },
});
