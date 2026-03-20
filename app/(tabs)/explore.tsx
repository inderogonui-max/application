import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HistoryScreen() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const BACKEND_URL = 'http://192.168.1.50:5000'; 

  const fetchHistory = async () => {
    const email = await AsyncStorage.getItem('userEmail');
    try {
      const response = await fetch(`${BACKEND_URL}/api/history/${email}`);
      const data = await response.json();
      setLogs(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchHistory(); }, []);

  const renderItem = ({ item }) => (
    <View style={styles.logCard}>
      <MaterialCommunityIcons name="history" size={24} color="#1A237E" style={styles.logIcon} />
      <View style={styles.logInfo}>
        <Text style={styles.logStatus}>Status: {item.status}</Text>
        <Text style={styles.logTime}>In: {item.in}</Text>
        <Text style={styles.logTime}>Out: {item.out !== 'None' ? item.out : '--:--'}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Parking History</Text>
      {loading ? <ActivityIndicator size="large" color="#1A237E" /> : (
        <FlatList data={logs} renderItem={renderItem} keyExtractor={(_, index) => index.toString()} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1A237E', marginTop: 40, marginBottom: 20 },
  logCard: { backgroundColor: 'white', padding: 15, borderRadius: 12, flexDirection: 'row', marginBottom: 12, elevation: 2 },
  logIcon: { marginRight: 15, alignSelf: 'center' },
  logInfo: { flex: 1 }, // Fix para sa missing property error
  logStatus: { fontWeight: 'bold', fontSize: 16, color: '#1A237E' },
  logTime: { fontSize: 13, color: '#546E7A', marginTop: 2 }
});