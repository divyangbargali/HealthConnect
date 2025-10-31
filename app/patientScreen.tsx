import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { router } from 'expo-router';
import { useCallback } from 'react';
import { Alert, BackHandler, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const patientData = {
  name: 'John Smith',
  address: '123 Main Street, New York, NY 10001',
  medicalRecords: [
    { date: '2024-01-15', condition: 'Hypertension', treatment: 'Prescribed Lisinopril 10mg daily' },
    { date: '2024-02-20', condition: 'Type 2 Diabetes', treatment: 'Metformin 500mg twice daily' },
    { date: '2024-03-10', condition: 'Annual Checkup', treatment: 'Blood work normal, continue current medications' },
    { date: '2024-04-05', condition: 'Flu Symptoms', treatment: 'Rest and fluids, symptom management' }
  ]
};

export default function PatientScreen() {
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => true;
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [])
  );

  const shareWithDoctor = async () => {
    try {
      await AsyncStorage.setItem('sharedPatientData', JSON.stringify(patientData));
      Alert.alert('Success', 'Patient data shared with doctor successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to share patient data');
    }
  };

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Patient Profile</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.patientInfo}>
        <Text style={styles.sectionTitle}>Patient Information</Text>
        <Text style={styles.patientName}>{patientData.name}</Text>
        <Text style={styles.address}>{patientData.address}</Text>
      </View>
      
      <View style={styles.medicalSection}>
        <Text style={styles.sectionTitle}>Medical Records</Text>
        {patientData.medicalRecords.map((record, index) => (
          <View key={index} style={styles.recordCard}>
            <Text style={styles.recordDate}>{record.date}</Text>
            <Text style={styles.recordCondition}>{record.condition}</Text>
            <Text style={styles.recordTreatment}>{record.treatment}</Text>
          </View>
        ))}
      </View>
      
      <TouchableOpacity style={styles.shareButton} onPress={shareWithDoctor}>
        <Text style={styles.shareButtonText}>Share with Doctor</Text>
      </TouchableOpacity>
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
    color: '#2c5aa0',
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
    color: '#2c5aa0',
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
    color: '#2c5aa0',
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
  shareButton: {
    backgroundColor: '#28a745',
    margin: 15,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom:50
  },
  shareButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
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
    backgroundColor: '#dc3545',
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
