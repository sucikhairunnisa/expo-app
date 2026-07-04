import React, { useState, useEffect, useRef } from 'react';
import {
  Alert,
  Animated,
  Easing,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * LoginScreen Component
 * A premium modern login screen with smooth entry animations and ambient floating circles.
 */
const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  // Monitor keyboard visibility to adjust layout centering
  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(showEvent, () => {
      setIsKeyboardVisible(true);
    });
    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      setIsKeyboardVisible(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  // Animation values
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoTranslateY = useRef(new Animated.Value(-40)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(100)).current;

  // Avatar Animations
  const avatarScale = useRef(new Animated.Value(0.3)).current;
  const avatarOpacity = useRef(new Animated.Value(0)).current;

  // Background floating elements animations
  const floatAnim1 = useRef(new Animated.Value(0)).current;
  const floatAnim2 = useRef(new Animated.Value(0)).current;
  const floatAnim3 = useRef(new Animated.Value(0)).current;

  // Trigger floating animations
  useEffect(() => {
    const createFloatAnimation = (animValue, duration, txMax, tyMax) => {
      return Animated.loop(
        Animated.sequence([
          Animated.timing(animValue, {
            toValue: 1,
            duration: duration,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(animValue, {
            toValue: 0,
            duration: duration,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );
    };

    Animated.parallel([
      createFloatAnimation(floatAnim1, 8000, 30, -40),
      createFloatAnimation(floatAnim2, 11000, -25, 35),
      createFloatAnimation(floatAnim3, 9500, 35, 25),
    ]).start();
  }, [floatAnim1, floatAnim2, floatAnim3]);

  // Entrance animations
  useEffect(() => {
    Animated.parallel([
      // Avatar Animation
      Animated.spring(avatarScale, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(avatarOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      // Logo Fade In + Slide Down
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.back(1)),
        useNativeDriver: true,
      }),
      Animated.timing(logoTranslateY, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.back(1)),
        useNativeDriver: true,
      }),
      // Card Fade In + Slide Up
      Animated.timing(cardOpacity, {
        toValue: 1,
        duration: 1000,
        delay: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(cardTranslateY, {
        toValue: 0,
        duration: 1000,
        delay: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [logoOpacity, logoTranslateY, cardOpacity, cardTranslateY, avatarScale, avatarOpacity]);

  // Login action validation
  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Perhatian', 'Harap isi Username dan Password.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (username.trim() === password.trim()) {
        navigation.replace('Main');
      } else {
        Alert.alert('Gagal Masuk', 'Username atau Password salah.');
      }
    }, 1500);
  };

  // Setup interpolations for floating circles
  const circle1TranslateX = floatAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 30],
  });
  const circle1TranslateY = floatAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -40],
  });

  const circle2TranslateX = floatAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -35],
  });
  const circle2TranslateY = floatAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 25],
  });

  const circle3TranslateX = floatAnim3.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 25],
  });
  const circle3TranslateY = floatAnim3.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 35],
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Moving Ambient Background Circles */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.ambientCircle,
          styles.circle1,
          { transform: [{ translateX: circle1TranslateX }, { translateY: circle1TranslateY }] },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.ambientCircle,
          styles.circle2,
          { transform: [{ translateX: circle2TranslateX }, { translateY: circle2TranslateY }] },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.ambientCircle,
          styles.circle3,
          { transform: [{ translateX: circle3TranslateX }, { translateY: circle3TranslateY }] },
        ]}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={
            isKeyboardVisible
              ? [styles.scrollContent, { justifyContent: 'flex-start' }]
              : styles.scrollContent
          }
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Section */}
          <Animated.View
            style={[
              styles.headerContainer,
              { opacity: logoOpacity, transform: [{ translateY: logoTranslateY }] },
            ]}
          >
            {/* Profil Avatar berbentuk lingkaran */}
            <Animated.View style={[
              styles.avatarWrapper,
              { opacity: avatarOpacity, transform: [{ scale: avatarScale }] }
            ]}>
              <Image
                source={require('../assets/images/profile.jpg')}
                style={styles.avatarImage}
              />
            </Animated.View>

            <Text style={styles.titleText}>PORTOFOLIO APP</Text>
            <Text style={styles.subtitleText}>Selamat Datang Mahasiswa</Text>
            <Text style={styles.descText}>
              Silakan login menggunakan NIM Anda untuk melihat portofolio pribadi.
            </Text>
          </Animated.View>

          {/* Form Login Card */}
          <Animated.View
            style={[
              styles.cardContainer,
              { opacity: cardOpacity, transform: [{ translateY: cardTranslateY }] },
            ]}
          >
            {/* Username Input */}
            <CustomInput
              label="Username / NIM"
              iconName="person-outline"
              placeholder="Masukkan Username atau NIM"
              value={username}
              onChangeText={setUsername}
              keyboardType="numeric"
            />

            {/* Password Input */}
            <CustomInput
              label="Password"
              iconName="lock-closed-outline"
              placeholder="Masukkan Password"
              value={password}
              onChangeText={setPassword}
              isPassword={true}
              secureTextEntry={true}
              keyboardType="default"
              autoComplete="password"
              textContentType="password"
            />

            {/* Forgot Password Link */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                Alert.alert(
                  'Lupa Password',
                  'Lupa password? Silakan hubungi administrator atau dosen untuk melakukan reset password.'
                );
              }}
              style={styles.forgotPasswordContainer}
            >
              <Text style={styles.forgotPasswordText}>Lupa Password?</Text>
            </TouchableOpacity>

            <View style={styles.buttonSpacer} />

            {/* Login Button */}
            <CustomButton title="MASUK" onPress={handleLogin} loading={isLoading} />
          </Animated.View>

          {/* Footer Section */}
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>Pemrograman Mobile</Text>
            <Text style={styles.footerText}>Proyek Akhir</Text>
            <Text style={styles.footerText}>Universitas Yatsi Madani</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0', // Background utama
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  ambientCircle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: '#F4E4D4', // Accent (#F4E4D4)
    opacity: 0.45,
  },
  circle1: {
    width: 250,
    height: 250,
    top: -50,
    left: -50,
    backgroundColor: '#E8C7A2', // Secondary (#E8C7A2)
    opacity: 0.3,
  },
  circle2: {
    width: 180,
    height: 180,
    bottom: 120,
    right: -40,
    backgroundColor: '#F4E4D4',
  },
  circle3: {
    width: 120,
    height: 120,
    top: 250,
    right: 20,
    backgroundColor: '#E8C7A2',
    opacity: 0.25,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarWrapper: {
    width: 106,
    height: 106,
    borderRadius: 53,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#C89B6D', // Gold / Primary
    marginBottom: 16,
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarImage: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  titleText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#3D2F2F', // Text utama
    letterSpacing: 4,
    marginBottom: 6,
  },
  subtitleText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#C89B6D', // Primary
    marginBottom: 8,
  },
  descText: {
    fontSize: 13,
    color: '#7A6A5F', // Text sekunder
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 20,
  },
  cardContainer: {
    backgroundColor: '#FFFFFF', // Card Login
    borderRadius: 28, // Radius lebih besar
    padding: 28, // Padding lebih rapi
    borderWidth: 1,
    borderColor: '#E8D8C9', // Border
    // Shadow lebih soft
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
    marginBottom: 36,
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginTop: 4,
    marginBottom: 16,
  },
  forgotPasswordText: {
    color: '#C89B6D', // Gold
    fontSize: 13,
    fontWeight: '600',
  },
  buttonSpacer: {
    height: 12,
  },
  footerContainer: {
    alignItems: 'center',
    marginTop: 'auto',
    gap: 2,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#A5968A', // Grey abu-abu lembut
    textAlign: 'center',
  },
});
