import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AppButton, AppCard, AppContainer, colors } from '../../components/Styled';
import { useAppContext } from '../../context/AppContext';

const categories = ['Plumber', 'Electrician', 'Painter', 'Carpenter', 'HVAC'];

export const CraftsmanProfileSetupScreen: React.FC = () => {
  const { craftsmen, setCraftsmen } = useAppContext();
  const existing = craftsmen.find(c => c.id === 'craftsman-1');

  const [businessName, setBusinessName] = useState(existing?.businessName ?? '');
  const [category, setCategory] = useState(existing?.category ?? categories[0]);
  const [regions, setRegions] = useState(existing?.regions.join(', ') ?? '');
  const [availability, setAvailability] = useState(existing?.availability ?? '');
  const [about, setAbout] = useState(existing?.about ?? '');

  const handleSave = () => {
    const regionTags = regions
      .split(',')
      .map(r => r.trim())
      .filter(Boolean);

    setCraftsmen(prev => {
      const updated = {
        id: 'craftsman-1',
        businessName,
        category,
        regions: regionTags,
        availability,
        about,
        avatarUrl: existing?.avatarUrl,
        rating: existing?.rating,
      };

      const other = prev.filter(p => p.id !== 'craftsman-1');
      return [updated, ...other];
    });
  };

  return (
    <AppContainer>
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <Text style={styles.title}>Craftsman profile</Text>
        <AppCard>
          <Text style={styles.label}>Business name</Text>
          <TextInput style={styles.input} value={businessName} onChangeText={setBusinessName} placeholder="Your company name" />

          <Text style={styles.label}>Category</Text>
          <View style={styles.tagRow}>
            {categories.map(cat => (
              <Text
                key={cat}
                style={[styles.tag, cat === category ? styles.tagActive : styles.tagInactive]}
                onPress={() => setCategory(cat)}
              >
                {cat}
              </Text>
            ))}
          </View>

          <Text style={styles.label}>Regions served</Text>
          <TextInput
            style={styles.input}
            value={regions}
            onChangeText={setRegions}
            placeholder="Berlin Mitte, Berlin Friedrichshain"
          />

          <Text style={styles.label}>Availability</Text>
          <TextInput style={styles.input} value={availability} onChangeText={setAvailability} placeholder="Mo-Fr 8-16h" />

          <Text style={styles.label}>About us</Text>
          <TextInput
            style={[styles.input, { height: 120 }]}
            value={about}
            onChangeText={setAbout}
            placeholder="Tell customers about your experience"
            multiline
          />

          <AppButton label="Save Profile" onPress={handleSave} />
        </AppCard>
      </ScrollView>
    </AppContainer>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textDark,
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
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    fontWeight: '600',
  },
  tagActive: {
    backgroundColor: colors.primaryBlue,
    color: '#FFFFFF',
  },
  tagInactive: {
    backgroundColor: '#E5E7EB',
    color: colors.textDark,
  },
});

export default CraftsmanProfileSetupScreen;
