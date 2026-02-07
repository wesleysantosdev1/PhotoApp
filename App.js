import React from "react";
import {View, Text, StyleSheet } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App(){
  return(
    <SafeAreaProvider style={styles.container}>
      <Text>Seja bem vindo ao meu app PhotosSheep</Text>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    alignItems: 'center', 
    paddingTop: 40, 
  }
})