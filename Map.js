import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import * as Location from 'expo-location';
import { FontAwesome, FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const Map = ({ navigation }) => {
  const [region, setRegion] = useState(null);
  const [hospitals, setHospitals] = useState([
    {
      name: 'First Hospital',
      coordinates: { latitude: 13.0500, longitude: 80.2333 },
      distance: '100m',
      feasibility: '100%',
      phone: '1234567890',
    },
    {
      name: 'Second Hospital',
      coordinates: { latitude: 13.0827, longitude: 80.2707 },
      distance: '200m',
      feasibility: '90%',
      phone: '0987654321',
    },
    {
      name: 'Third Hospital',
      coordinates: { latitude: 13.0674, longitude: 80.2499 },
      distance: '500m',
      feasibility: '85%',
      phone: '1122334455',
    },
    // ...add more hospital data as needed
  ]);

  useEffect(() => {
    const getLocation = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = location.coords;
        setRegion({
          latitude,
          longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        });
      } else {
        console.log('Location permission denied');
      }
    };

    getLocation();
  }, []);

  const focusOnHospital = (coordinates) => {
    setRegion({
      ...coordinates,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Ionicons name="home" size={28} color="#0A84FF" />
        </TouchableOpacity>
        <View style={styles.iconGroup}>
          <TouchableOpacity onPress={() => navigation.navigate('Notification')}>
            <Ionicons name="notifications-sharp" size={28} color="#FF9500" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Community')}>
            <Ionicons name="megaphone" size={28} color="#34C759" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.mapContainer}>
        {region && (
          <MapView
            style={styles.map}
            region={region}
            showsUserLocation={true}
            loadingEnabled={true}
          >
            {hospitals.map((hospital, index) => (
              <Marker
                key={index}
                coordinate={hospital.coordinates}
                title={hospital.name}
                onPress={() => focusOnHospital(hospital.coordinates)}
              >
                <Callout onPress={() => Linking.openURL(`tel:${hospital.phone}`)}>
                  <View style={styles.callout}>
                    <Text style={styles.calloutTitle}>{hospital.name}</Text>
                    <Text style={styles.calloutText}>Distance: {hospital.distance}</Text>
                    <Text style={styles.calloutText}>Feasibility: {hospital.feasibility}</Text>
                    <Text style={styles.calloutText}>Tap to call: {hospital.phone}</Text>
                  </View>
                </Callout>
              </Marker>
            ))}
          </MapView>
        )}
      </View>

      <ScrollView style={styles.infoContainer} showsVerticalScrollIndicator={false}>
        {hospitals.map((hospital, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.infoBox, index % 2 === 0 ? styles.infoBoxAlt : null]}
            onPress={() => focusOnHospital(hospital.coordinates)}
          >
            <Text style={styles.title}>{hospital.name}</Text>
            <Text style={styles.text}><FontAwesome name="map-marker" size={16} color="#007AFF" /> Distance: {hospital.distance}</Text>
            <Text style={styles.text}><FontAwesome name="bicycle" size={16} color="#34C759" /> Feasibility: {hospital.feasibility}</Text>
            <Text style={styles.text}><FontAwesome name="phone" size={16} color="#FF3B30" /> {hospital.phone}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity>
          <FontAwesome name="stethoscope" size={24} color="#FF3B30" />
        </TouchableOpacity>
        <TouchableOpacity>
          <MaterialCommunityIcons name="clipboard-text" size={24} color="#FFCC00" />
        </TouchableOpacity>
        <TouchableOpacity>
          <FontAwesome5 name="pills" size={24} color="#0A84FF" />
        </TouchableOpacity>
        <TouchableOpacity>
          <MaterialCommunityIcons name="watch" size={24} color="#34C759" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    marginTop:40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    padding: 10,
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  homeButton: {
    padding: 10,
  },
  iconGroup: {
    flexDirection: 'row',
    width: 70,
    justifyContent: 'space-between',
  },
  mapContainer: {
    flex: 1,
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 10,
  },
  map: {
    flex: 1,
    width: '100%',
  },
  callout: {
    width: 150,
    padding: 5,
  },
  calloutTitle: {
    fontWeight: 'bold',
    color: '#007AFF',
    fontSize: 14,
  },
  calloutText: {
    fontSize: 12,
    color: '#4A4A4A',
  },
  infoContainer: {
    flex: 1,
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  infoBox: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    borderColor: '#D1D5DB',
    borderWidth: 1,
  },
  infoBoxAlt: {
    backgroundColor: '#F9FAFB',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 5,
  },
  text: {
    fontSize: 14,
    color: '#4A4A4A',
    marginTop: 5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFF',
    paddingVertical: 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
});

export default Map;
