import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {StatusBar} from 'react-native';

// Screens
import LoginScreen from './src/screens/LoginScreen';
import CongeladosScreen from './src/screens/CongeladosScreen';
import AssadosScreen from './src/screens/AssadosScreen';
import RelatoriosScreen from './src/screens/RelatoriosScreen';
import ConfiguracoesScreen from './src/screens/ConfiguracoesScreen';

// Icons (usando react-native-vector-icons)
import Icon from 'react-native-vector-icons/MaterialIcons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName = '';

          if (route.name === 'Congelados') {
            iconName = 'ac-unit';
          } else if (route.name === 'Assados') {
            iconName = 'bakery-dining';
          } else if (route.name === 'Relatórios') {
            iconName = 'assessment';
          } else if (route.name === 'Configurações') {
            iconName = 'settings';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#6B7280',
        headerShown: false,
      })}>
      <Tab.Screen name="Congelados" component={CongeladosScreen} />
      <Tab.Screen name="Assados" component={AssadosScreen} />
      <Tab.Screen name="Relatórios" component={RelatoriosScreen} />
      <Tab.Screen name="Configurações" component={ConfiguracoesScreen} />
    </Tab.Navigator>
  );
}

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{headerShown: false}}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={TabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;