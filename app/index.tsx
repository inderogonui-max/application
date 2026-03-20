import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, View, Alert } from 'react-native';
import { Button, Text, TextInput, Title } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const BACKEND_URL = 'http://192.168.254.118:5000';

  const handleLogin = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/user-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const res = await response.json();

      if (res.status === "success") {
        // Importante: I-save ang email para sa Exit button kag History
        await AsyncStorage.setItem('userEmail', email);
        await AsyncStorage.setItem('userName', res.name);
        router.replace('/(tabs)');
      } else {
        Alert.alert("Error", "Invalid Email or Password");
      }
    } catch (e) {
      Alert.alert("Connection Error", "Check if Flask is running.");
    }
  };

  return (
    <View style={styles.container}>
      <Title style={styles.title}>PHINMA UI Parking</Title>
      <Text style={styles.subtitle}>User Mobile Access</Text>
      
      <TextInput label="Email" value={email} onChangeText={setEmail} mode="outlined" style={styles.input} />
      <TextInput label="Password" value={password} onChangeText={setPassword} mode="outlined" secureTextEntry style={styles.input} />

      <Button mode="contained" onPress={handleLogin} style={styles.button}>Log In</Button>
      <Button mode="text" onPress={() => router.push('/register')}>Create Account</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 25, backgroundColor: '#fff' },
  title: { textAlign: 'center', fontSize: 28, fontWeight: 'bold', color: '#1A237E' },
  subtitle: { textAlign: 'center', marginBottom: 30, color: 'gray' },
  input: { marginBottom: 15 },
  button: { marginTop: 10, paddingVertical: 5, backgroundColor: '#1A237E' },
});