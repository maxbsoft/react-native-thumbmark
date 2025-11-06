import { useState, useEffect } from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {
  getDeviceId,
  getFingerprint,
  getPersistentId,
} from 'react-native-thumbmark';

export default function App() {
  const [deviceId, setDeviceId] = useState<string>('Loading...');
  const [persistentId, setPersistentId] = useState<string>('Loading...');
  const [fingerprint, setFingerprint] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadThumbmarkData();
  }, []);

  const loadThumbmarkData = async () => {
    try {
      setLoading(true);
      const id = await getDeviceId();
      const pid = await getPersistentId();
      const fp = await getFingerprint();
      setDeviceId(id);
      setPersistentId(pid);
      setFingerprint(fp);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Thumbmark Device Fingerprint</Text>

      {loading && <ActivityIndicator size="large" color="#007AFF" />}

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {error}</Text>
        </View>
      )}

      {!loading && !error && (
        <>
          <View style={styles.section}>
            <Text style={styles.label}>Device ID (SHA-256):</Text>
            <Text style={styles.value}>{deviceId}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Persistent ID (UUID):</Text>
            <Text style={styles.value}>{persistentId}</Text>
            <Text style={styles.description}>
              This ID persists across app reinstalls
            </Text>
          </View>

          {fingerprint && (
            <View style={styles.section}>
              <Text style={styles.label}>Fingerprint Details:</Text>
              <Text style={styles.json}>
                {JSON.stringify(fingerprint, null, 2)}
              </Text>
            </View>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  value: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#666',
    backgroundColor: '#f8f8f8',
    padding: 10,
    borderRadius: 4,
  },
  json: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: '#666',
    backgroundColor: '#f8f8f8',
    padding: 10,
    borderRadius: 4,
  },
  errorContainer: {
    backgroundColor: '#fee',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  errorText: {
    color: '#c00',
    fontSize: 14,
  },
  description: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    fontStyle: 'italic',
  },
});
