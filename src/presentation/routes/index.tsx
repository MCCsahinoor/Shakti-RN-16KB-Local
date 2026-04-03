import React from 'react';
import AppStack from './AppStack';
import {NavigationContainer} from '@react-navigation/native';
import { EliteCircleProvider } from '../context/EliteCircleContext';
import { ScanProvider } from '../context/TokenScanContext';
import { FavColorPlate } from '../context/ColorMixerQuotationDetailsContext';

const Router = () => {
  return (
    <NavigationContainer>
      <EliteCircleProvider>
        <ScanProvider>
          <FavColorPlate> 
            <AppStack />
          </FavColorPlate>
        </ScanProvider>
      </EliteCircleProvider>
    </NavigationContainer>
  );
};

export default Router;
