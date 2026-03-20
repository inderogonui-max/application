import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [data, setData] = useState({ available: 0, occupied: 0, total: 5 });
  const [user, setUser] = useState({ name: '', rfid: '' });
  
  const BACKEND_URL = 'http://192.168.1.50:5000';

  useEffect(() => {
    const loadData = async () => {
      const name = await AsyncStorage.getItem('userName');
      const rfid = await AsyncStorage.getItem('userRFID');
      setUser({ name: name || 'User', rfid: rfid || 'N/A' });
    };
    loadData();

    const fetchStatus = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/parking-status`);
        const json = await res.json();
        setData(json);
      } catch (e) { console.error("Connection Error", e); }
    };
    
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000); 
    return () => clearInterval(interval);
  }, []);

  const handleExit = async () => {
    const email = await AsyncStorage.getItem('userEmail');
    Alert.alert("Confirm Exit", "Sigurado ka bala nga mag-gwa na?", [
      { text: "Indi", style: "cancel" },
      { text: "Huo, Exit na", onPress: async () => {
          await fetch(`${BACKEND_URL}/api/user-exit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email }),
          });
          Alert.alert("Success", "Naka-exit ka na!");
      }}
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Maayong Adlaw,</Text>
        <Text style={styles.name}>{user.name}</Text>
        <View style={styles.rfidBadge}>
          <MaterialCommunityIcons name="card-account-details" size={16} color="#78909C" />
          <Text style={styles.rfidText}> RFID ID: {user.rfid}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statBox, { backgroundColor: '#E8F5E9' }]}>
          <MaterialCommunityIcons name="check-circle" size={30} color="#2E7D32" />
          <Text style={styles.statLabel}>Available</Text>
          <Text style={styles.statValue}>{data.available}</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: '#FFEBEE' }]}>
          <MaterialCommunityIcons name="car-brake-parking" size={30} color="#C62828" />
          <Text style={styles.statLabel}>Occupied</Text>
          <Text style={styles.statValue}>{data.occupied}</Text>
        </View>
      </View>

      <View style={styles.actionSection}>
        <Text style={styles.sectionTitle}>Parking Actions</Text>
        <TouchableOpacity style={styles.exitBtn} onPress={handleExit}>
          <MaterialCommunityIcons name="logout-variant" size={24} color="white" />
          <Text style={styles.exitText}>EXIT PARKING SLOT</Text>
        </TouchableOpacity>
        <Text style={styles.hintText}>Pinduta ang button kon mag-gwa sa parking area.</Text>
      </View>
    </ScrollView>
  );
}

// DIRI ANG SOLUSYON SA IMO MGA ERROR (COMPLETE STYLE DEFINITIONS)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 20 },
  header: { marginTop: 50, marginBottom: 30 },
  welcome: { fontSize: 16, color: '#546E7A' },
  name: { fontSize: 28, fontWeight: 'bold', color: '#1A237E' },
  rfidBadge: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  rfidText: { fontSize: 14, color: '#78909C' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  statBox: { width: '47%', padding: 20, borderRadius: 15, alignItems: 'center' },
  statLabel: { fontSize: 14, marginTop: 10, color: '#455A64' },
  statValue: { fontSize: 32, fontWeight: 'bold' },
  actionSection: { marginTop: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#37474F', marginBottom: 15 },
  exitBtn: { backgroundColor: '#1A237E', padding: 20, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  exitText: { color: 'white', fontWeight: 'bold', marginLeft: 10 },
  hintText: { textAlign: 'center', color: '#90A4AE', fontSize: 12, marginTop: 15 }
});