import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { AppCard, AppContainer, colors } from '../../components/Styled';
import { useAppContext } from '../../context/AppContext';

export const CustomerProfileScreen: React.FC = () => {
  const { reviews } = useAppContext();

  return (
    <AppContainer>
      <Text style={styles.header}>Your profile</Text>
      <AppCard>
        <Text style={styles.name}>Sophie Müller</Text>
        <Text style={styles.subtitle}>Berlin customer since 2024</Text>
      </AppCard>
      <Text style={[styles.header, { marginTop: 24 }]}>Past reviews you left</Text>
      <FlatList
        data={reviews.filter(r => r.customerId === 'customer-1')}
        keyExtractor={item => item.id}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No reviews yet</Text>
            <Text style={styles.emptySubtitle}>Leave a review once a job is completed.</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <AppCard>
            <Text style={styles.reviewTitle}>Craftsman #{item.craftsmanId}</Text>
            <Text style={styles.rating}>{'★'.repeat(item.stars)}{'☆'.repeat(5 - item.stars)}</Text>
            <Text style={styles.reviewText}>{item.comment}</Text>
          </AppCard>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        contentContainerStyle={{ paddingBottom: 60 }}
      />
    </AppContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textDark,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 24,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textDark,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.textMuted,
  },
  reviewTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textDark,
  },
  rating: {
    fontSize: 18,
    color: colors.accentOrange,
    marginVertical: 6,
  },
  reviewText: {
    fontSize: 15,
    color: colors.textMuted,
  },
});

export default CustomerProfileScreen;
