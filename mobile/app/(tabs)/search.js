import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_BASE = process.env.EXPO_API_URL || 'http://localhost:5000';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(
        `${API_BASE}/api/content/search?q=${query}&type=all`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setResults(response.data.results || []);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.resultCard}>
      {item.poster_url && (
        <Image source={{ uri: item.poster_url }} style={styles.posterImage} />
      )}
      <View style={styles.resultInfo}>
        <Text style={styles.resultTitle} numberOfLines={2}>
          {item.title}
        </Text>
        {item.rating && (
          <Text style={styles.resultRating}>★ {item.rating.toFixed(1)}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search content..."
          placeholderTextColor="#666"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {!searched && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Search for movies and TV shows</Text>
        </View>
      )}

      {searched && results.length === 0 && !loading && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No results found</Text>
        </View>
      )}

      {results.length > 0 && (
        <FlatList
          data={results}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  searchContainer: {
    padding: 16,
    paddingTop: 24,
    flexDirection: 'row',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    padding: 12,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: '#f5f5f5',
    fontSize: 14,
  },
  searchButton: {
    padding: 12,
    paddingHorizontal: 20,
    backgroundColor: '#3B82F6',
    borderRadius: 4,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: 'white',
    fontWeight: '500',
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
  listContainer: {
    padding: 16,
  },
  resultCard: {
    flexDirection: 'row',
    marginBottom: 16,
    borderRadius: 4,
    overflow: 'hidden',
    borderColor: '#2a2a2a',
    borderWidth: 1,
  },
  posterImage: {
    width: 100,
    height: 150,
    backgroundColor: '#2a2a2a',
  },
  resultInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#f5f5f5',
    marginBottom: 8,
  },
  resultRating: {
    fontSize: 12,
    color: '#3B82F6',
  },
});
