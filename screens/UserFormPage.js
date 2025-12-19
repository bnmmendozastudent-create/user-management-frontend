
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { userAPI } from '../services/api';

const UserFormPage = ({ navigation, route }) => {
  const user = route.params?.user;
  const isEditing = !!user;

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
      });
    }
  }, [user]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.first_name.trim()) {
      newErrors.first_name = 'Required';
    }
    if (!formData.last_name.trim()) {
      newErrors.last_name = 'Required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Required';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fill in all fields correctly');
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await userAPI.updateUser(user.id, formData);
        Alert.alert('Success', 'User updated');
      } else {
        await userAPI.createUser(formData);
        Alert.alert('Success', 'User created');
      }
      navigation.goBack();
    } catch (error) {
      const errorMessage = error.response?.data?.email?.[0] || 'Failed to save user';
      Alert.alert('Error', errorMessage);
      console.error('Submit error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formContainer}>
          {isEditing && (
            <View style={styles.idContainer}>
              <Text style={styles.idLabel}>Editing User ID {user.id}</Text>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>First Name</Text>
            <TextInput
              style={[styles.input, errors.first_name && styles.inputError]}
              placeholder="Enter first name"
              placeholderTextColor="#999"
              value={formData.first_name}
              onChangeText={(value) => handleInputChange('first_name', value)}
            />
            {errors.first_name ? (
              <Text style={styles.errorText}>{errors.first_name}</Text>
            ) : null}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Last Name</Text>
            <TextInput
              style={[styles.input, errors.last_name && styles.inputError]}
              placeholder="Enter last name"
              placeholderTextColor="#999"
              value={formData.last_name}
              onChangeText={(value) => handleInputChange('last_name', value)}
            />
            {errors.last_name ? (
              <Text style={styles.errorText}>{errors.last_name}</Text>
            ) : null}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="Enter email address"
              placeholderTextColor="#999"
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {errors.email ? (
              <Text style={styles.errorText}>{errors.email}</Text>
            ) : null}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone</Text>
            <TextInput
              style={[styles.input, errors.phone && styles.inputError]}
              placeholder="Enter phone number"
              placeholderTextColor="#999"
              value={formData.phone}
              onChangeText={(value) => handleInputChange('phone', value)}
              keyboardType="phone-pad"
            />
            {errors.phone ? (
              <Text style={styles.errorText}>{errors.phone}</Text>
            ) : null}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={[styles.input, styles.textArea, errors.address && styles.inputError]}
              placeholder="Enter full address"
              placeholderTextColor="#999"
              value={formData.address}
              onChangeText={(value) => handleInputChange('address', value)}
              multiline={true}
              numberOfLines={4}
              textAlignVertical="top"
            />
            {errors.address ? (
              <Text style={styles.errorText}>{errors.address}</Text>
            ) : null}
          </View>

          <TouchableOpacity
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitButtonText}>
                {isEditing ? 'Update User' : 'Create User'}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
            disabled={loading}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  formContainer: {
    padding: 20,
  },
  idContainer: {
    backgroundColor: '#000',
    padding: 12,
    marginBottom: 24,
  },
  idLabel: {
    color: '#fff',
    fontSize: 11,
    letterSpacing: 1,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 10,
    color: '#666',
    marginBottom: 8,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#000',
    padding: 14,
    fontSize: 15,
    color: '#000',
    letterSpacing: 0.3,
  },
  inputError: {
    borderWidth: 2,
    borderColor: '#000',
  },
  textArea: {
    height: 100,
    paddingTop: 14,
  },
  errorText: {
    color: '#000',
    fontSize: 11,
    marginTop: 6,
    letterSpacing: 0.5,
  },
  submitButton: {
    backgroundColor: '#000',
    padding: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  cancelButton: {
    backgroundColor: '#fff',
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#000',
  },
  cancelButtonText: {
    color: '#000',
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
});

export default UserFormPage;