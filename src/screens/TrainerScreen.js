import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

const TrainerScreen = () => {
  const [qrValue, setQrValue] = useState('');

  const generateQrCode = () => {
    const timestamp = new Date().getTime(); 
    const newQrValue = `trainer-qr-${timestamp}`; 
    setQrValue(newQrValue);
  };

  useEffect(() => {
    generateQrCode(); 

    const interval = setInterval(() => {
      generateQrCode();
    }, 60 * 60 * 1000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>QR-код тренера</Text>
      {qrValue ? (
        <QRCode value={qrValue} size={200} />
      ) : (
        <Text>Генерация QR-кода...</Text>
      )}
      <Text style={styles.note}>
        Этот QR-код обновляется каждый час.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  note: {
    marginTop: 20,
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
});

export default TrainerScreen;
