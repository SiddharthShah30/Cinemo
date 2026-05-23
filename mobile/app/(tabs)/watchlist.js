import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_BASE = process.env.EXPO_API_URL || 'http://localhost:5000';

export default function WatchlistScreen() {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWatchlist = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const response = await axios.get(`${API_BASE}/api/watchlist`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setWatchlist(response.data || []);
      } catch (error) {
        console.error('Failed to load watchlist:', error);
      } finally {
        setLoading(false);
      }
    };

    loadWatchlist();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      {item.poster_url && (
        <Image source={{ uri: item.poster_url }} style={styles.posterImage} />
      )}
      <Text style={styles.title} numberOfLines={2}>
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

  if (watchlist.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your watchlist is empty</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={watchlist}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
  loadingText: {
    flex: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 16,
    color: '#999',
  },
  gridContainer: {
    padding: 12,
  },
  card: {
    flex: 1,
    margin: 6,
    borderRadius: 4,
    overflow: 'hidden',
    borderColor: '#2a2a2a',
    borderWidth: 1,
  },
  posterImage: {
    width: '100%',
    aspectRatio: 2 / 3,
    backgroundColor: '#2a2a2a',
  },
  title: {
    padding: 8,
    fontSize: 12,
    fontWeight: '500',
    color: '#f5f5f5',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});
