import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Login from '@/pages/auth';
import tw from '@/lib/tailwind';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider style={tw`flex-1 bg-${isDarkMode ? 'black' : 'white'}`}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor={isDarkMode ? '#000000' : '#ffffff'} 
      />
      <Login />
    </SafeAreaProvider>
  );
}

export default App;
