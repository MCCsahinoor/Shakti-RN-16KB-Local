import React, { Component } from 'react';
import {
  StatusBar,
  StyleSheet,
  BackHandler,
  Alert,
  Appearance,
  LogBox,
} from 'react-native';
import './global.css';
import Routes from './src/presentation/routes';
import CustomToastUI from './src/presentation/components/CustomToastUI';
import CustomShowAlert from './src/presentation/components/CustomShowAlert';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { getStore, getPersistor } from './src/presentation/store';
import NoInternetConnection from './src/presentation/components/noInternetConnections';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from './src/presentation/theme/theme';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { setupQueryPersistence } from './src/presentation/TanstackQueryPersist';
import ErrorBoundary from './src/presentation/components/ErrorBoundary';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

class App extends Component {
  private backHandler: { remove: () => void } | null = null;

  public queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        gcTime: 24 * 60 * 60 * 1000, // 24 hours
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: 3,
        // Global persistence settings for all queries
        // You can override these in individual queries
        // persist: true, // Enable persistence for all queries by default
      },
    },
  });

  componentDidMount() { 
    LogBox.ignoreLogs([
      'Mappls error setLogoGravity: Method not Provisioned',
      'Mappls error setLogoGravity: Method not Provisioned',
      'Mappls error enableTraffic: Method not Provisioned',
      'Mappls error enableTrafficClosure: Method not Provisioned',
      'Mappls error enableTrafficFreeFlow: Method not Provisioned',
      'Mappls error enableTrafficNonFreeFlow: Method not Provisioned',
      'Mappls error enableTrafficStopIcon: Method not Provisioned',
    ]);

    Appearance.setColorScheme('light');

    // Set up back handler
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBackPress,
    );

    // Set up React Query persistence with the new module
    setupQueryPersistence({
      queryClient: this.queryClient,
    });
  }

  componentWillUnmount() {
    this.backHandler?.remove();
  }

  handleBackPress = () => {
    Alert.alert(
      'Exit App',
      'Are you sure you want to exit?',
      [
        {
          text: 'Cancel',
          onPress: () => null,
          style: 'cancel',
        },
        { text: 'OK', onPress: () => BackHandler.exitApp() },
      ],
      { cancelable: false },
    );
    return true;
  };

  render() {
    return (
      // <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: Colors.full_white }}
        edges={['bottom', 'left', 'right']}>
        <StatusBar
          barStyle={'light-content'}
          translucent={true}
          backgroundColor={'transparent'}
        />
        <ErrorBoundary
          onError={(error, errorInfo) => {
            // Custom error handling - you can add analytics, crash reporting, etc.
            console.log('Global error caught:', error, errorInfo);
            // Example: Send to analytics service
            // analytics.track('app_error', { error: error.message, stack: error.stack });
          }}
          showErrorDetails={__DEV__} // Show error details only in development
        >
          <QueryClientProvider client={this.queryClient}>
            <Provider store={getStore()}>
              <PersistGate loading={null} persistor={getPersistor()}>
                <Routes />
                <CustomToastUI />
                <CustomShowAlert />
                <NoInternetConnection />
              </PersistGate>
            </Provider>
          </QueryClientProvider>
        </ErrorBoundary>

      </SafeAreaView>
      // </GestureHandlerRootView>
    );
  }
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
});

export default App;
