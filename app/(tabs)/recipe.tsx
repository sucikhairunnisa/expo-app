import { View, Text } from "react-native";
import React from "react";
import { Link } from "expo-router";
import Header from "@/components/Header";

const RecipeScreen = () => {
  return (
    <View>
      <Header/>
      <Text>Ini Halaman Recipe</Text>
      <Link style={{ fontSize: 20, color: "blue" }} href={"/"}>
        Kembali
      </Link>
    </View>
  );
};

export default RecipeScreen;