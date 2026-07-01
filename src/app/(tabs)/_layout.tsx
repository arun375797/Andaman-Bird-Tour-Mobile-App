import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import { Platform, View } from 'react-native';

import { WhatsAppFab } from '@/components/buttons/WhatsAppFab';
import { COLORS } from '@/constants/colors';

type TabIconName = keyof typeof Ionicons.glyphMap;

function TabIcon({ name, focused }: { name: TabIconName; focused: boolean }) {
  return (
    <View
      className={`h-10 w-10 items-center justify-center rounded-2xl ${
        focused ? 'bg-brand/10' : 'bg-transparent'
      }`}
    >
      <Ionicons name={name} size={22} color={focused ? COLORS.brand.DEFAULT : COLORS.ink.subtle} />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: COLORS.brand.DEFAULT,
          tabBarInactiveTintColor: COLORS.ink.subtle,
          tabBarBackground: () =>
            Platform.OS === 'ios' ? (
              <BlurView intensity={72} tint="light" style={{ flex: 1 }} />
            ) : (
              <View className="flex-1 bg-white" />
            ),
          tabBarStyle: {
            position: 'absolute',
            borderTopWidth: 0,
            elevation: 0,
            backgroundColor: Platform.OS === 'android' ? '#ffffff' : 'transparent',
            height: 72,
            paddingBottom: 10,
            paddingTop: 8,
          },
          tabBarLabelStyle: {
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: '600',
            letterSpacing: 0.2,
            marginTop: 2,
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ focused }) => (
              <TabIcon name={focused ? 'home' : 'home-outline'} focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="tours"
          options={{
            title: 'Tours',
            tabBarIcon: ({ focused }) => (
              <TabIcon name={focused ? 'compass' : 'compass-outline'} focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="birds"
          options={{
            title: 'Birds',
            tabBarIcon: ({ focused }) => (
              <TabIcon name={focused ? 'leaf' : 'leaf-outline'} focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="contact"
          options={{
            title: 'Contact',
            tabBarIcon: ({ focused }) => (
              <TabIcon name={focused ? 'chatbubbles' : 'chatbubbles-outline'} focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="more"
          options={{
            title: 'More',
            tabBarIcon: ({ focused }) => (
              <TabIcon name={focused ? 'grid' : 'grid-outline'} focused={focused} />
            ),
          }}
        />
      </Tabs>
      <WhatsAppFab />
    </>
  );
}
