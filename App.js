import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons'; // Biblioteca nativa do Expo

// Importação das suas telas (certifique-se de que o caminho está correto)
import Home from './src/Telas/Home';
import Portfolio from './src/Telas/Portfolio';
import Contato from './src/Telas/Contato';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#1A243A" />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#2f68d6', // Cor da aba ativa (Azul)
          tabBarInactiveTintColor: 'gray', // Cor da aba inativa
          tabBarLabelPosition: 'below-icon', // DESAFIO: Ícone sobre o label
          headerShown: false, // Esconde o cabeçalho superior padrão
          tabBarStyle: {
            paddingBottom: 5,
            height: 60,
          }
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={Home} 
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="home" size={24} color={color} />
            )
          }} 
        />
        
        <Tab.Screen 
          name="Portfolio" 
          component={Portfolio} 
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="folder-shared" size={24} color={color} />
            )
          }} 
        />
        
        <Tab.Screen 
          name="Contato" 
          component={Contato} 
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="contact-mail" size={24} color={color} />
            )
          }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}