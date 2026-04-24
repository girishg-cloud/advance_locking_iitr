import "react-native-gesture-handler";
import { useEffect, useState } from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import { useFonts, Outfit_600SemiBold } from "@expo-google-fonts/outfit";
import { useFonts as useDmFonts, DMSans_400Regular, DMSans_500Medium } from "@expo-google-fonts/dm-sans";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { RideProvider } from "./src/context/RideContext";
import DashboardPage from "./src/pages/DashboardPage";
import AdminPage from "./src/pages/AdminPage";
import Login from "./src/components/Auth/Login";
import Signup from "./src/components/Auth/Signup";
import HomePage from "./src/pages/HomePage";
import LoadingSpinner from "./src/components/shared/LoadingSpinner";
import { COLORS } from "./src/theme/theme";

const Stack = createNativeStackNavigator();
SplashScreen.preventAutoHideAsync();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.background,
    card: COLORS.card,
    text: COLORS.text,
    primary: COLORS.primary,
    border: COLORS.border,
  },
};

function RootNavigator() {
  const { currentUser, userRole, authReady } = useAuth();

  if (!authReady) {
    return <LoadingSpinner label="Syncing account..." />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!currentUser ? (
        <>
          <Stack.Screen name="Home" component={HomePage} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Signup" component={Signup} />
        </>
      ) : (
        <>
          <Stack.Screen name="Dashboard" component={DashboardPage} />
          {userRole === "admin" && <Stack.Screen name="Admin" component={AdminPage} />}
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({ Outfit_600SemiBold });
  const [dmLoaded] = useDmFonts({ DMSans_400Regular, DMSans_500Medium });
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    if (fontsLoaded && dmLoaded) {
      setAppReady(true);
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, dmLoaded]);

  if (!appReady) {
    return <LoadingSpinner label="Loading app..." />;
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RideProvider>
          <NavigationContainer theme={navTheme}>
            <RootNavigator />
          </NavigationContainer>
        </RideProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
