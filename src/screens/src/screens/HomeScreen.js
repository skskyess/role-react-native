import React, { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import QRScanner from '../components/QRScanner';
import { visits } from '../data/visits';

const HomeScreen = () => {
  const [showScanner, setShowScanner] = useState(false);
  const [visitHistory, setVisitHistory] = useState(visits);

  const handleScanComplete = (newVisit) => {
    setVisitHistory([...visitHistory, newVisit]);
    setShowScanner(false);
  };

  return (
    <View style={styles.container}>
      {showScanner ? (
        <QRScanner onScanComplete={handleScanComplete} />
      ) : (
        <>
          <Text style={styles.title}>История посещений:</Text>
          {visitHistory.length > 0 ? (
            <FlatList
              data={visitHistory}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <View style={styles.historyItem}>
                  <Text>Группа: {item.group}</Text>
                  <Text>Время: {item.time}</Text>
                </View>
              )}
            />
          ) : (
            <Text style={styles.noVisits}>Посещений пока нет</Text>
          )}
          <Button title="Сканировать QR код" onPress={() => setShowScanner(true)} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  noVisits: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 20,
  },
  historyItem: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
  },
});

export default HomeScreen;
