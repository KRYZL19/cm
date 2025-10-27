import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { AppButton, AppContainer, colors } from '../components/Styled';
import { useAppContext } from '../context/AppContext';
import { UserRole } from '../types';

const roleCopy: Record<UserRole, { label: string; description: string }> = {
  customer: {
    label: 'Customer',
    description: 'Post a job request and connect with verified local craftsmen.',
  },
  craftsman: {
    label: 'Craftsman',
    description: 'Discover nearby customers looking for your expertise.',
  },
};

export const RoleSelectScreen: React.FC<{ onRoleSelected: (role: UserRole) => void }> = ({ onRoleSelected }) => {
  const { setCurrentRole } = useAppContext();

  const handleSelect = (role: UserRole) => {
    setCurrentRole(role);
    onRoleSelected(role);
  };

  return (
    <AppContainer>
      <View style={styles.logoSection}>
        <Text style={styles.logo}>CraftMatch</Text>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=60' }}
          style={styles.hero}
        />
        <Text style={styles.subtitle}>I am a...</Text>
      </View>
      <View style={styles.buttonsContainer}>
        {Object.entries(roleCopy).map(([role, { label, description }]) => (
          <View key={role} style={styles.card}>
            <Text style={styles.cardTitle}>{label}</Text>
            <Text style={styles.cardBody}>{description}</Text>
            <AppButton label={label} onPress={() => handleSelect(role as UserRole)} />
          </View>
        ))}
      </View>
    </AppContainer>
  );
};

const styles = StyleSheet.create({
  logoSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.primaryBlue,
    marginBottom: 16,
  },
  hero: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textDark,
  },
  buttonsContainer: {
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 15,
    color: colors.textMuted,
    marginBottom: 16,
  },
});

export default RoleSelectScreen;
