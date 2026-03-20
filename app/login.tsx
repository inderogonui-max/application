import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const BACKEND_URL = 'http://192.168.1.50:5000'; // Isli sang imo IP!

  const handleLogin = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/user-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (data.status === 'success') {
        await AsyncStorage.setItem('userEmail', data.email);
        await AsyncStorage.setItem('userName', data.name);
        await AsyncStorage.setItem('userRFID', data.rfid);
        router.replace('/(tabs)'); // Makasulod na sa Dashboard
      } else {
        Alert.alert("Error", "Invalid email or password");
      }
    } catch (e) {
      Alert.alert("Error", "Cannot connect to server");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PHINMA UI Parking</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Email" 
        onChangeText={setEmail} 
        autoCapitalize="none"
      />
      <TextInput 
        style={styles.input} 
        placeholder="Password" 
        secureTextEntry 
        onChangeText={setPassword} 
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: 'white' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1A237E', textAlign: 'center', marginBottom: 40 },
  input: { borderBottomWidth: 1, borderBottomColor: '#CCC', marginBottom: 20, padding: 10, fontSize: 16 },
  button: { backgroundColor: '#1A237E', padding: 15, borderRadius: 10, marginTop: 20 },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: 'bold', fontSize: 16 }
});