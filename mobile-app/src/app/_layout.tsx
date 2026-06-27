import { DarkTheme, ThemeProvider, Tabs } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const [loaded, error] = useFonts({
    'Inter-Regular': require('@/assets/fonts/Inter-Regular.ttf'),
    'Inter-Medium': require('@/assets/fonts/Inter-Medium.ttf'),
    'CormorantGaramond-Regular': require('@/assets/fonts/CormorantGaramond-Regular.ttf'),
    'CormorantGaramond-Italic': require('@/assets/fonts/CormorantGaramond-Italic.ttf'),
    'PlayfairDisplay-Medium': require('@/assets/fonts/PlayfairDisplay-Medium.ttf'),
    'SpecialElite-Regular': require('@/assets/fonts/SpecialElite-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <ThemeProvider value={DarkTheme}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#a594f9',
          tabBarInactiveTintColor: '#586a7f',
          tabBarStyle: {
            backgroundColor: '#08090c',
            borderTopColor: 'rgba(255, 255, 255, 0.055)',
            height: 64,
            paddingBottom: 10,
            paddingTop: 10,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontFamily: 'Inter-Medium',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Sanctuary',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="book-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="wanderers"
          options={{
            title: 'Wanderers',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="people-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="write"
          options={{
            title: 'Writing',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="create-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="resonance"
          options={{
            title: 'Resonance',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="musical-notes-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="well"
          options={{
            title: 'The Well',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="leaf-outline" size={size} color={color} />
            ),
          }}
        />
        
        {/* Utility screens (hidden from tab bar) */}
        <Tabs.Screen
          name="profile"
          options={{
            href: null,
          }}
        />
        <Tabs.Screen
          name="auth"
          options={{
            href: null,
          }}
        />
        {/* Hide explore template screen if still there */}
        <Tabs.Screen
          name="explore"
          options={{
            href: null,
          }}
        />
      </Tabs>
    </ThemeProvider>
  );
}
