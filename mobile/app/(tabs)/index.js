import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_BASE = process.env.EXPO_API_URL || 'http://localhost:5000';

export default function HomeScreen() {
  const [user, setUser] = useState(null);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        const token = await AsyncStorage.getItem('token');

        if (storedUser && token) {
          setUser(JSON.parse(storedUser));

          // Fetch trending content
          const response = await axios.get(`${API_BASE}/api/content/trending`, {
            headers: { Authorization: `Bearer ${token}` },
          });

          setTrending(response.data.trending || []);
        }
      } catch (error) {
        console.error('Failed to initialize:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  const renderTrendingItem = ({ item }) => (
    <TouchableOpacity style={styles.contentCard}>
      {item.poster_url && (
        <Image source={{ uri: item.poster_url }} style={styles.posterImage} />
      )}
      <Text style={styles.contentTitle} numberOfLines={2}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Welcome back, {user?.username}</Text>
        <Text style={styles.heroSubtitle}>Discover unlimited content</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Trending Now</Text>
        <FlatList
          data={trending.slice(0, 10)}
          renderItem={renderTrendingItem}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          scrollEnabled
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  hero: {
    padding: 24,
    paddingTop: 32,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '400',
    color: '#f5f5f5',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    fontWeight: '300',
    color: '#999',
  },
  section: {
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '400',
    color: '#f5f5f5',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  listContainer: {
    paddingHorizontal: 24,
  },
  contentCard: {
    width: 150,
    marginRight: 16,
    borderRadius: 4,
    overflow: 'hidden',
    borderColor: '#2a2a2a',
    borderWidth: 1,
  },
  posterImage: {
    width: 150,
    height: 225,
    backgroundColor: '#2a2a2a',
  },
  contentTitle: {
    padding: 8,
    fontSize: 12,
    fontWeight: '500',
    color: '#f5f5f5',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  loadingText: {
    flex: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 16,
    color: '#999',
  },
});
