import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React from 'react';
import { Text, View, Image } from 'react-native';
import Header from '../../components/Header';
import { COLOR } from "../constans/color";

const Index = () => {
  return (
    <LinearGradient
      colors={[COLOR.background, COLOR.backgroundLight]}
      style={{ flex: 1 }}
    >
      <Header />

      <View
        style={{
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Image
          source={require('../../assets/images/suci.jpg')}
          style={{
            width: 200,
            height: 200,
            borderRadius: 100,
            marginBottom: 20,
          }}
        />

        <Text>Suci Khairunnisa.</Text>
        <Text>23050733
          
        </Text>

        <Text
          style={{
            fontSize: 30,
            fontWeight: 'bold',
          }}
        >
          List Recipe
        </Text>

        <Link
          style={{ fontSize: 20, color: 'blue' }}
          href="/recipe/1"
        >
          Merah
        </Link>

        <Link
          style={{ fontSize: 20, color: 'blue' }}
          href="/recipe/22"
        >
          Kuning
        </Link>

        <Link
          style={{ fontSize: 20, color: 'blue' }}
          href="/recipe/333"
        >
          Hijau
        </Link>
      </View>
    </LinearGradient>
  );
};

export default Index;