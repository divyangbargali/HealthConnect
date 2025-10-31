import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View, BackHandler, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { router } from 'expo-router';

// ✅ Define the patient data structure
interface MedicalRecord {
  date: string;
  condition: string;
  treatment: string;
}

interface PatientData {
  name: string;
  address: string;
  medicalRecords: MedicalRecord[];
}

export default function DoctorScreen() {
  const [patientData, setPatientData] = useState<PatientData | null>(null);

  useEffect(() => {
    loadSharedData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => true;
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [])
  );

  const loadSharedData = async () => {
    try {
      const data = await AsyncStorage.getItem('sharedPatientData');
      if (data) {
        setPatientData(JSON.parse(data));
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load patient data');
    }
  };

  const handleLogout = () => {
    router.push('/');
  };

  if (!patientData) {
    return (
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Doctor Dashboard</Text>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No patient data shared yet</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Doctor Dashboard</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.patientInfo}>
        <Text style={styles.sectionTitle}>Shared Patient Data</Text>
        <Text style={styles.patientName}>{patientData.name}</Text>
        <Text style={styles.address}>{patientData.address}</Text>
      </View>

      <View style={styles.medicalSection}>
        <Text style={styles.sectionTitle}>Medical History</Text>
        {patientData.medicalRecords.map((record: MedicalRecord, index: number) => (
          <View key={index} style={styles.recordCard}>
            <Text style={styles.recordDate}>{record.date}</Text>
            <Text style={styles.recordCondition}>{record.condition}</Text>
            <Text style={styles.recordTreatment}>{record.treatment}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#dc3545',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#666',
  },
  patientInfo: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dc3545',
    marginBottom: 10,
  },
  patientName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  address: {
    fontSize: 14,
    color: '#666',
  },
  medicalSection: {
    margin: 15,
  },
  recordCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  recordDate: {
    fontSize: 12,
    color: '#dc3545',
    fontWeight: 'bold',
  },
  recordCondition: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 5,
  },
  recordTreatment: {
    fontSize: 14,
    color: '#666',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  logoutButton: {
    backgroundColor: '#2c5aa0',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  logoutButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
