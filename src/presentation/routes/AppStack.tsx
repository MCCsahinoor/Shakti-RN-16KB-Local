import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {Dimensions} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {Colors} from '../theme/theme';
import NestedDrawerMenu from '../components/NestedDrawerMenu';
import {AUTH_ROUTES, DRAWER_ROUTES, MAIN_ROUTES} from './CommonAppRoutes';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

/*** AUTH STACK NAVIGATOR ***/
const AuthStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
      }}>
      {AUTH_ROUTES?.map(route => (
        <Stack.Screen
          key={route.name}
          name={route.name}
          component={route.component}
        />
      ))}
    </Stack.Navigator>
  );
};

/*** MAIN STACK NAVIGATOR ***/
const MainStack = () => {
  return (
    <Stack.Navigator
      // initialRouteName="WebView"
      screenOptions={{
        headerShown: false,
      }}>
      {MAIN_ROUTES?.map(route => (
        <Stack.Screen
          key={route.name}
          name={route.name}
          component={route.component}
        />
      ))}
    </Stack.Navigator>
  );
};

/*** DRAWER STACK NAVIGATOR  ***/
const DrawerStack = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={props => <NestedDrawerMenu {...props} />}
      screenOptions={{
        headerShown: false,
        swipeEnabled: true,
        drawerActiveBackgroundColor: '#aa18ea',
        drawerActiveTintColor: '#fff',
        drawerInactiveTintColor: '#333',
        drawerPosition: 'right',
        drawerLabelStyle: {
          marginLeft: 0,
          fontFamily: 'Roboto-Medium',
          fontSize: 15,
        },
        drawerStyle: {
          // width: Dimensions.get('window').width,
          width: Dimensions.get('window').width,
          margin: 0,
          padding: 0,
          backgroundColor: Colors.full_white,
        },
        drawerType: 'front',
        // overlayColor: 'transparent',
        overlayColor: '#00000085',
      }}>
      {/* DRAWER ROUTES */}
      {DRAWER_ROUTES?.map(route => (
        <Drawer.Screen
          key={route.name}
          name={route.name}
          component={route.component}
          options={{swipeEnabled: true}}
        />
      ))}
    </Drawer.Navigator>
  );
};

/*** ROOT STACK NAVIGATOR ***/
const AppStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="AuthStack"
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}>
      {/* AUTH STACK */}
      <Stack.Screen
        name="AuthStack"
        component={AuthStack}
        options={{
          gestureEnabled: false,
        }}
      />

      {/* MAIN STACK */}
      <Stack.Screen
        name="MainStack"
        component={MainStack}
        options={{
          gestureEnabled: false,
        }}
      />

      {/* DRAWER STACK */}
      <Stack.Screen
        name="DrawerStack"
        component={DrawerStack}
        options={{
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default AppStack;
