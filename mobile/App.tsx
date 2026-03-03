import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { ToastProvider } from './context/ToastContext';
import HomeScreen from './screens/Home';
import AddLotteryScreen from './screens/AddLottery';
import type { RootStackParamList } from './types/navigation';

export type { RootStackParamList } from './types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => (
  <SafeAreaProvider>
    <ToastProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: '#0a7ea4' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '600' },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Lotteries' }}
          />
          <Stack.Screen
            name="AddLottery"
            component={AddLotteryScreen}
            options={{ title: 'Add Lottery' }}
          />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </ToastProvider>
  </SafeAreaProvider>
);

export default App;
