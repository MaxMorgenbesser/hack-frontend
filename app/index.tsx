
import { Ionicons } from "@expo/vector-icons";
import {
    createBottomTabNavigator
} from "@react-navigation/bottom-tabs";
import * as Notifications from 'expo-notifications';

 const Tab = createBottomTabNavigator();

 import { useEffect } from "react";
import History from "../pages/history";
import Prompt from "../pages/prompt";

 const Index = () => {

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

async function requestUserPermission() {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  
  if (finalStatus !== 'granted') {
    console.log('Failed to get push token for push notification!');
    return;
  }
  
  try {
    const token = await Notifications.getExpoPushTokenAsync();
    console.log('Expo Push Token:', token.data);
    return token.data;
  } catch (error) {
    console.log('Error getting Expo push token:', error);
  }
}

    useEffect(() => {
        requestUserPermission();
        
        // Listen for notifications when app is in foreground
        const subscription = Notifications.addNotificationReceivedListener(notification => {
            console.log('Notification received:', notification);
        });
        
        // Listen for notification interactions
        const responseSubscription = Notifications.addNotificationResponseReceivedListener(response => {
            console.log('Notification tapped:', response);
        });
        
        return () => {
            subscription.remove();
            responseSubscription.remove();
        };
    }, []);

    return (
        <Tab.Navigator 
            screenOptions={{ 
                headerShown: false,
                tabBarActiveTintColor: "#007AFF",
                tabBarInactiveTintColor: "#8E8E93",
                tabBarStyle: {
                    backgroundColor: "#FFFFFF",
                    borderTopWidth: 1,
                    borderTopColor: "#E5E5EA",
                    paddingBottom: 8,
                    paddingTop: 8,
                    height: 88,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: "500",
                    marginTop: 4,
                }
            }}
        >
            <Tab.Screen 
                name="History" 
                component={History}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="time-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen 
                name="Prompt" 
                component={Prompt}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="chatbubble-outline" size={size} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    )
 }

 export default Index;