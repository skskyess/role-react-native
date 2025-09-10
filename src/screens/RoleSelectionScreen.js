import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const RoleSelectionScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Выберите роль</Text>
      <Button title="Я ученик" onPress={() => alert('Вы выбрали ученика')} />
      <Button
        title="Я тренер"
        onPress={() => {
          console.log('Переход на экран тренера');
          navigation.navigate('Trainer'); 
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default RoleSelectionScreen;
