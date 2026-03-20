import { View, StyleSheet } from 'react-native';
import { Text, Title, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function ModalScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Title>System Support</Title>
      <Text style={styles.text}>For parking assistance or lost RFID cards, please visit the Security Office at the Main Gate.</Text>
      <Button mode="outlined" onPress={() => router.back()}>Dismiss</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  text: { textAlign: 'center', marginBottom: 20, lineHeight: 20 }
});
