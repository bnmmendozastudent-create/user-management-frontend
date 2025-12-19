// App.js - Elegant Minimalistic Navigation Version
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UserListPage from './screens/UserListPage';
import UserFormPage from './screens/UserFormPage';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="UserList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#000',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: '300',
            fontSize: 18,
            letterSpacing: 2,
          },
          headerBackTitle: 'Back',
        }}
      >
        <Stack.Screen 
          name="UserList" 
          component={UserListPage}
          options={{ title: 'USER MANAGEMENT' }}
        />
        <Stack.Screen 
          name="UserForm" 
          component={UserFormPage}
          options={({ route }) => ({ 
            title: route.params?.user ? 'EDIT USER' : 'NEW USER'
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}