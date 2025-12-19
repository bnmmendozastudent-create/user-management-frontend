// screens/UserListPage.js - Elegant Minimalistic Design
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { userAPI } from '../services/api';

const UserListPage = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await userAPI.getAllUsers();
      setUsers(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch users');
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchUsers();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    fetchUsers();
  };

  const handleDelete = (id, name) => {
    Alert.alert(
      'Delete User',
      `Delete ${name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await userAPI.deleteUser(id);
              Alert.alert('Success', 'User deleted');
              fetchUsers();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete user');
              console.error('Delete error:', error);
            }
          },
        },
      ]
    );
  };

  const handleEdit = (user) => {
    navigation.navigate('UserForm', { user });
  };

  const renderUserItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.name}>{item.first_name} {item.last_name}</Text>
        <Text style={styles.id}>ID {item.id}</Text>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{item.email}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Phone</Text>
          <Text style={styles.infoValue}>{item.phone}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Address</Text>
          <Text style={styles.infoValue} numberOfLines={2}>{item.address}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => handleEdit(item)}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item.id, `${item.first_name} ${item.last_name}`)}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#000" />
        <Text style={styles.loadingText}>Loading</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerCount}>{users.length} Users</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('UserForm')}
        >
          <Text style={styles.addButtonText}>Add New User</Text>
        </TouchableOpacity>
      </View>

      {users.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>No users found</Text>
          <Text style={styles.emptySubText}>Create your first user</Text>
        </View>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => `user-${item.id}`}
          renderItem={renderUserItem}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl 
              refreshing={refreshing} 
              onRefresh={onRefresh}
              tintColor="#000"
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
    letterSpacing: 1,
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#000',
  },
  headerCount: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
    letterSpacing: 1,
  },
  addButton: {
    backgroundColor: '#000',
    padding: 16,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#000',
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: '400',
    color: '#000',
    letterSpacing: 0.5,
    flex: 1,
  },
  id: {
    fontSize: 11,
    color: '#666',
    letterSpacing: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  infoSection: {
    padding: 16,
  },
  infoRow: {
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 10,
    color: '#666',
    marginBottom: 4,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  infoValue: {
    fontSize: 14,
    color: '#000',
    letterSpacing: 0.3,
  },
  buttonContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  editButton: {
    flex: 1,
    padding: 14,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#e0e0e0',
  },
  deleteButton: {
    flex: 1,
    padding: 14,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  buttonText: {
    color: '#000',
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    letterSpacing: 1,
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 13,
    color: '#999',
    letterSpacing: 0.5,
  },
});

export default UserListPage;