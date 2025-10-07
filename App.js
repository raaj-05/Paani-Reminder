import { StyleSheet, SafeAreaView, StatusBar, Platform } from 'react-native';
import React from 'react';
import MainStackNavigator from './src/navigation/MainStackNavigator';
import { AppProvider } from './src/Context/Context';
import { NavigationContainer } from '@react-navigation/native';

const App = () => {
  return (
    <AppProvider>
      <NavigationContainer>
        <SafeAreaView style={styles.container}>
          <StatusBar barStyle="dark-content" backgroundColor="#000000" />
          <MainStackNavigator />
        </SafeAreaView>
      </NavigationContainer>
    </AppProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: '#eeeeeeff',
  },
});
