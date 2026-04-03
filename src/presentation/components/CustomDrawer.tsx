import React from 'react';
import {StyleSheet, View, Dimensions} from 'react-native';
import {DrawerContentScrollView} from '@react-navigation/drawer';
import NestedDrawerMenu from './NestedDrawerMenu';

function CustomDrawer({navigation}: {navigation: any}) {
  return (
    <View style={styles.container}>
      <DrawerContentScrollView
        contentContainerStyle={styles.drawerContent}
        style={styles.drawer}
        scrollEnabled={false}>
        <NestedDrawerMenu navigation={navigation} />
      </DrawerContentScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: Dimensions.get('window').width,
    margin: 0,
    padding: 0,
    backgroundColor: 'red',
  },
  drawer: {
    flex: 1,
    width: Dimensions.get('window').width,
    margin: 0,
    padding: 0,
  },
  drawerContent: {
    flex: 1,
    width: Dimensions.get('window').width,
    margin: 0,
    padding: 0,
  },
});

export default CustomDrawer;
