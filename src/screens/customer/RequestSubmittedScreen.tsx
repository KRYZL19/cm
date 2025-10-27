import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppButton, AppContainer, AppCard, colors } from '../../components/Styled';

export const RequestSubmittedScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <AppContainer>
      <AppCard>
        <Text style={styles.title}>Request submitted!</Text>
        <Text style={styles.body}>Your request is visible to local craftsmen in your region.</Text>
        <Text style={styles.body}>You will get a notification and email if someone is interested within 24h.</Text>
        <AppButton label="Go to Messages" onPress={() => navigation.navigate('Customer', { screen: 'Messages' })} />
      </AppCard>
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
  body: {
    fontSize: 16,
    color: colors.textMuted,
    marginBottom: 12,
  },
});

export default RequestSubmittedScreen;
