import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
};

export const colors = {
  primaryBlue: '#4A90E2',
  accentOrange: '#FF8C42',
  grayBackground: '#F5F7FA',
  textDark: '#1F2933',
  textMuted: '#6B7280',
};

export const AppContainer: React.FC<{ children: React.ReactNode; padding?: number }>
= ({ children, padding = 16 }) => {
  return <View style={[styles.container, { padding }]}>{children}</View>;
};

export const AppCard: React.FC<{ children: React.ReactNode }>
= ({ children }) => {
  return <View style={styles.card}>{children}</View>;
};

export const AppButton: React.FC<ButtonProps> = ({ label, onPress, variant = 'primary' }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === 'primary' ? styles.buttonPrimary : styles.buttonSecondary,
        pressed && { opacity: 0.85 }
      ]}
    >
      <Text style={[styles.buttonText, variant === 'secondary' && styles.buttonSecondaryText]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.grayBackground,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  button: {
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonPrimary: {
    backgroundColor: colors.accentOrange,
  },
  buttonSecondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.textMuted,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  buttonSecondaryText: {
    color: colors.textDark,
  },
});
