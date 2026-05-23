import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  AsyncStorage,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Failed to load user:', error);
      }
    };

    loadUser();
  }, []);

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Logout',
        onPress: async () => {
          try {
            await AsyncStorage.removeItem('user');
            await AsyncStorage.removeItem('token');
            // Navigate to login (implement navigation as needed)
          } catch (error) {
            console.error('Logout error:', error);
          }
        },
      },
    ]);
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.username.charAt(0).toUpperCase()}</Text>
        </View>

        <Text style={styles.username}>{user.username}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Full Name</Text>
          <Text style={styles.infoValue}>{user.full_name || 'Not set'}</Text>
        </View>
      </View>

      <View style={styles.actionsSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.aboutSection}>
        <Text style={styles.aboutTitle}>About Cinemo</Text>
        <Text style={styles.aboutText}>
          Cinemo v1.0.0 - A modern streaming platform for movies and TV shows.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 32,
    borderBottomColor: '#2a2a2a',
    borderBottomWidth: 1,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '500',
    color: 'white',
  },
  username: {
    fontSize: 20,
    fontWeight: '500',
    color: '#f5f5f5',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#999',
  },
  infoSection: {
    padding: 16,
    borderBottomColor: '#2a2a2a',
    borderBottomWidth: 1,
  },
  infoItem: {
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#999',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    color: '#f5f5f5',
  },
  actionsSection: {
    padding: 16,
  },
  logoutButton: {
    padding: 16,
    backgroundColor: 'transparent',
    borderRadius: 4,
    borderColor: '#EF4444',
    borderWidth: 1,
    alignItems: 'center',
  },
  logoutText: {
    color: '#EF4444',
    fontWeight: '500',
    fontSize: 16,
  },
  aboutSection: {
    padding: 16,
    paddingTop: 32,
    borderTopColor: '#2a2a2a',
    borderTopWidth: 1,
  },
  aboutTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#f5f5f5',
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 14,
    color: '#999',
    lineHeight: 20,
  },
  loadingText: {
    flex: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 16,
    color: '#999',
  },
});
