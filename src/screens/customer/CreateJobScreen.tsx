import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppButton, AppContainer, AppCard, colors } from '../../components/Styled';
import { useAppContext } from '../../context/AppContext';
import { JobRequest } from '../../types';

export const CreateJobScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { setJobRequests } = useAppContext();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [sizeInfo, setSizeInfo] = useState('');
  const [materialsInfo, setMaterialsInfo] = useState('');
  const [region, setRegion] = useState('');

  const handleSubmit = () => {
    if (!title || !description || !sizeInfo || !region) {
      Alert.alert('Missing information', 'Please fill in all required fields.');
      return;
    }

    const newRequest: JobRequest = {
      id: `job-${Date.now()}`,
      customerId: 'customer-1',
      title,
      description,
      sizeInfo,
      materialsInfo: materialsInfo || undefined,
      region,
      media: ['https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=600&q=60'],
      status: 'open',
    };

    setJobRequests(prev => [newRequest, ...prev]);
    navigation.navigate('RequestSubmitted');
    setTitle('');
    setDescription('');
    setSizeInfo('');
    setMaterialsInfo('');
    setRegion('');
  };

  return (
    <AppContainer>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Create a new job request</Text>
        <AppCard>
          <View style={styles.uploadRow}>
            <AppButton label="Add photo" onPress={() => Alert.alert('Upload', 'Photo upload placeholder')} variant="secondary" />
            <AppButton label="Add video" onPress={() => Alert.alert('Upload', 'Video upload placeholder')} variant="secondary" />
          </View>
          <Text style={styles.label}>What exactly needs to be done?</Text>
          <TextInput
            style={[styles.input, { minHeight: 80 }]}
            placeholder="Describe the issue"
            value={description}
            onChangeText={setDescription}
            multiline
          />
          <Text style={styles.label}>Job title</Text>
          <TextInput
            style={styles.input}
            placeholder="Leaking sink in bathroom"
            value={title}
            onChangeText={setTitle}
          />
          <Text style={styles.label}>How large is the project?</Text>
          <TextInput
            style={styles.input}
            placeholder="Small fix, medium renovation..."
            value={sizeInfo}
            onChangeText={setSizeInfo}
          />
          <Text style={styles.label}>Optional: Which materials are involved?</Text>
          <TextInput
            style={styles.input}
            placeholder="Pipes, tiles, wood..."
            value={materialsInfo}
            onChangeText={setMaterialsInfo}
          />
          <Text style={styles.label}>Region</Text>
          <TextInput
            style={styles.input}
            placeholder="Berlin Mitte"
            value={region}
            onChangeText={setRegion}
          />
          <AppButton label="Submit Request" onPress={handleSubmit} />
        </AppCard>
      </ScrollView>
    </AppContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 60,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 16,
  },
  uploadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textDark,
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#FFFFFF',
    fontSize: 15,
    color: colors.textDark,
  },
});

export default CreateJobScreen;
