import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthProvider, AuthContext } from "./src/context/AuthContext";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import HomeScreen from "./src/screens/HomeScreen";
import DetailScreen from "./src/screens/DetailScreen";
import CreateScreen from "./src/screens/CreateScreen";

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { token } = useContext(AuthContext);

  return (
    <Stack.Navigator initialRouteName="Home">
     
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: "EcoCampus" }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: "Ürün Detay" }} />

      
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Giriş" }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ title: "Kayıt Ol" }} />

      {token ? (
        <Stack.Screen name="Create" component={CreateScreen} options={{ title: "Yeni İlan" }} />
      ) : null}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </SafeAreaView>
    </AuthProvider>
  );
}