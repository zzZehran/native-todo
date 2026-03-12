import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { Stack, Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ConvexProvider, ConvexReactClient } from 'convex/react';

const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
  unsavedChangesWarning: false,
});

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export default function RootLayout() {
  const { colorScheme } = useColorScheme();

  return (
    <ConvexProvider client={convex}>
      <ThemeProvider value={NAV_THEME[colorScheme ?? 'light']}>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <Stack/>
        {/* <Tabs>
          <Tabs.Screen
            name="allTasks"
            // redirect={true}
            options={{
              tabBarIcon: ({ focused }) => (
                <MaterialIcons name="house" size={28} color={focused ? 'cyan' : 'black'} />
              ),
            }}
          />
          <Tabs.Protected guard={false}>
          <Tabs.Screen
            name="index"
            options={{
              tabBarIcon: () => <MaterialIcons name="123" size={28} />,
            }}
          />
          </Tabs.Protected>
        </Tabs> */}
        <PortalHost />
      </ThemeProvider>
    </ConvexProvider>
  );
}
