import React from 'react';
import { StyleSheet, View, Image } from 'react-native';
import MainHeader from './MainHeader';

function HeaderGroup({ navigation, refreshData }: any) {

  return (
    <View>
      <Image
        source={require('../../assets/images/background.png')}
        style={{
          height: 150,
          width: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          objectFit: 'fill',
          backgroundColor: '#D6F1FF',
        }}
      />
      <MainHeader navigation={navigation} refreshData={refreshData} />
    </View>
  );
}

const stylesIn = StyleSheet.create({});

export default HeaderGroup;
