import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { AppCard, AppContainer, colors } from '../components/Styled';
import { useAppContext } from '../context/AppContext';

export const CalendarScreen: React.FC = () => {
  const { chats, jobRequests, currentRole, craftsmen } = useAppContext();

  const appointments = useMemo(() => {
    return chats
      .filter(chat => Boolean(chat.acceptedSlot))
      .map(chat => {
        const job = jobRequests.find(j => j.id === chat.jobId);
        const craftsman = craftsmen.find(c => c.id === chat.craftsmanId);
        return {
          id: chat.id,
          slot: chat.acceptedSlot!,
          jobTitle: job?.title ?? 'Job',
          region: job?.region ?? 'Region',
          counterpart:
            currentRole === 'customer'
              ? craftsman?.businessName ?? 'Craftsman'
              : `Customer ${job?.customerId ?? ''}`,
        };
      });
  }, [chats, jobRequests, currentRole, craftsmen]);

  return (
    <AppContainer>
      <Text style={styles.header}>Upcoming appointments</Text>
      <FlatList
        data={appointments}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 60 }}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No appointments yet</Text>
            <Text style={styles.emptySubtitle}>Confirm a slot in chat to see it appear here.</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <AppCard>
            <Text style={styles.slot}>{item.slot}</Text>
            <Text style={styles.title}>{item.jobTitle}</Text>
            <Text style={styles.subtitle}>{item.region}</Text>
            <Text style={styles.badge}>{item.counterpart}</Text>
          </AppCard>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
      />
    </AppContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 16,
  },
  slot: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primaryBlue,
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textDark,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    marginVertical: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#E0F2FE',
    borderRadius: 20,
    color: colors.primaryBlue,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 48,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.textMuted,
    textAlign: 'center',
  },
});

export default CalendarScreen;
