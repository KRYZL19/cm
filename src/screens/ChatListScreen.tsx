import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppContainer, AppCard, colors } from '../components/Styled';
import { useAppContext } from '../context/AppContext';
import { ChatThread } from '../types';

export const ChatListScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { chats, currentRole, craftsmen, jobRequests } = useAppContext();

  const threads = useMemo(() => {
    if (!currentRole) return [];
    if (currentRole === 'customer') {
      return chats.filter(chat => chat.customerId === 'customer-1');
    }
    return chats.filter(chat => chat.craftsmanId === 'craftsman-1');
  }, [chats, currentRole]);

  const renderItem = ({ item }: { item: ChatThread }) => {
    const lastMessage = item.messages[item.messages.length - 1];
    const job = jobRequests.find(j => j.id === item.jobId);
    const counterpart = craftsmen.find(c => c.id === item.craftsmanId);
    const title = currentRole === 'customer' ? counterpart?.businessName ?? 'Craftsman' : `Customer ${job?.customerId ?? ''}`;

    return (
      <AppCard>
        <Text style={styles.title}>{title}</Text>
        {lastMessage && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {lastMessage.text || (lastMessage.offerPriceEUR ? `Offer: €${lastMessage.offerPriceEUR}` : 'New update')}
          </Text>
        )}
        {item.acceptedSlot && (
          <Text style={styles.slot}>Confirmed slot: {item.acceptedSlot}</Text>
        )}
        <View style={styles.footerRow}>
          <Text style={styles.region}>{job?.region ?? 'Unknown region'}</Text>
          <Text style={styles.link} onPress={() => navigation.navigate('Chat', { chatId: item.id })}>
            Open chat
          </Text>
        </View>
      </AppCard>
    );
  };

  return (
    <AppContainer padding={16}>
      <FlatList
        data={threads}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No conversations yet</Text>
            <Text style={styles.emptySubtitle}>Start by {currentRole === 'customer' ? 'creating a job request' : 'accepting a job'}.</Text>
          </View>
        )}
      />
    </AppContainer>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textDark,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    marginTop: 4,
  },
  slot: {
    fontSize: 14,
    color: colors.primaryBlue,
    marginTop: 8,
    fontWeight: '500',
  },
  footerRow: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  region: {
    fontSize: 14,
    color: colors.textMuted,
  },
  link: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.accentOrange,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 48,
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

export default ChatListScreen;
