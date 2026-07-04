import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';

// Import Screens
import AktivitasScreen from '../screens/AktivitasScreen';
import BiodataScreen from '../screens/BiodataScreen';
import DetailRecipeScreen from '../screens/DetailRecipeScreen';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import PendidikanScreen from '../screens/PendidikanScreen';
import RecipeListScreen from '../screens/RecipeListScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Tab Bar Icon Wrapper
 * Renders the outline icon and a modern line indicator below it when focused.
 */
const TabIcon = ({ name, color, focused }) => {
  const scaleValue = React.useRef(new Animated.Value(focused ? 1.15 : 1)).current;

  React.useEffect(() => {
    Animated.spring(scaleValue, {
      toValue: focused ? 1.18 : 1.0,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, [focused]);

  return (
    <View style={styles.tabIconContainer}>
      <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
        <Ionicons name={name} size={22} color={color} />
      </Animated.View>
      {focused && <View style={styles.activeIndicator} />}
    </View>
  );
};

/**
 * Main Bottom Tab Navigator
 */
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#C89B6D', // Primary (#C89B6D)
        tabBarInactiveTintColor: '#7A6A5F', // Text Secondary (#7A6A5F)
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ color, focused }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Biodata') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Pendidikan') {
            iconName = focused ? 'school' : 'school-outline';
          } else if (route.name === 'Aktivitas') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Recipe') {
            iconName = focused ? 'restaurant' : 'restaurant-outline';
          }

          return <TabIcon name={iconName} color={color} focused={focused} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Biodata" component={BiodataScreen} options={{ tabBarLabel: 'Biodata' }} />
      <Tab.Screen name="Pendidikan" component={PendidikanScreen} options={{ tabBarLabel: 'Pendidikan' }} />
      <Tab.Screen name="Aktivitas" component={AktivitasScreen} options={{ tabBarLabel: 'Aktivitas' }} />
      <Tab.Screen name="Recipe" component={RecipeListScreen} options={{ tabBarLabel: 'Recipe' }} />
    </Tab.Navigator>
  );
};

/**
 * Root Stack Navigator
 */
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            animation: 'fade',
          }}
        />
        <Stack.Screen
          name="Main"
          component={MainTabs}
          options={{
            animation: 'slide_from_bottom',
          }}
        />
        <Stack.Screen
          name="DetailRecipe"
          component={DetailRecipeScreen}
          options={{
            animation: 'slide_from_right',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E8D8C9',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: Platform.OS === 'ios' ? 88 : 72,
    paddingBottom: Platform.OS === 'ios' ? 28 : 12,
    paddingTop: 10,
    // Shadow pada bagian atas
    shadowColor: '#C89B6D',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
  },
  activeIndicator: {
    width: 14,
    height: 3,
    backgroundColor: '#C89B6D', // Primary (#C89B6D)
    borderRadius: 1.5,
    marginTop: 3,
  },
});
