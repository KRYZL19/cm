import React, { useMemo, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { AppButton, AppContainer, colors } from '../components/Styled';
import { useAppContext } from '../context/AppContext';
import { ChatMessage } from '../types';

type ChatRouteProps = RouteProp<{ Chat: { chatId: string } }, 'Chat'>;

export const ChatScreen: React.FC = () => {
  const route = useRoute<ChatRouteProps>();
  const { chatId } = route.params;
  const { chats, setChats, currentRole, currentUserId } = useAppContext();
  const [message, setMessage] = useState('');

  const chat = useMemo(() => chats.find(c => c.id === chatId), [chatId, chats]);

  const appendMessage = (newMessage: ChatMessage) => {
    setChats(prev =>
      prev.map(thread =>
        thread.id === chatId
          ? { ...thread, messages: [...thread.messages, newMessage] }
          : thread
      )
    );
  };

  const handleSend = (content?: Partial<ChatMessage>) => {
    if (!chat) return;
    if (!message && !content) {
      return;
    }

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      fromUserId: currentUserId,
      toUserId: currentRole === 'customer' ? chat.craftsmanId : chat.customerId,
      timestamp: Date.now(),
      text: content?.text ?? message,
      offerPriceEUR: content?.offerPriceEUR,
      proposedSlots: content?.proposedSlots,
    };

    appendMessage(newMessage);
    setMessage('');
  };

  const handleAcceptSlot = (slot: string) => {
    setChats(prev =>
      prev.map(thread =>
        thread.id === chatId ? { ...thread, acceptedSlot: slot } : thread
      )
    );
    Alert.alert('Appointment confirmed', `You confirmed ${slot}`);
  };

  if (!chat) {
    return (
      <AppContainer>
        <Text style={{ marginTop: 40, textAlign: 'center' }}>Chat not found.</Text>
      </AppContainer>
    );
  }

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isMine = item.fromUserId === currentUserId;
    return (
      <View style={[styles.messageRow, isMine ? styles.messageRowRight : styles.messageRowLeft]}>
        <View style={[styles.bubble, isMine ? styles.bubbleMine : styles.bubbleTheirs]}>
          {item.offerPriceEUR ? (
            <Text style={[styles.offerText, !isMine && styles.offerTextTheirs]}>Offer: €{item.offerPriceEUR}</Text>
          ) : null}
          {item.proposedSlots ? (
            <View style={styles.slotWrap}>
              <Text style={[styles.offerText, !isMine && styles.offerTextTheirs]}>Proposed slots</Text>
              {item.proposedSlots.map(slot => (
                <Pressable
                  key={slot}
                  style={styles.slotButton}
                  onPress={() => currentRole === 'customer' && handleAcceptSlot(slot)}
                  disabled={currentRole !== 'customer'}
                >
                  <Text style={styles.slotText}>{slot}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}
          {item.text ? (
            <Text style={[styles.messageText, !isMine && styles.messageTextTheirs]}>{item.text}</Text>
          ) : null}
        </View>
      </View>
    );
  };

  return (
    <AppContainer padding={0}>
      <FlatList
        contentContainerStyle={styles.listContent}
        data={chat.messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
      />
      {chat.acceptedSlot && (
        <View style={styles.confirmedBanner}>
          <Text style={styles.bannerText}>Appointment confirmed: {chat.acceptedSlot}</Text>
        </View>
      )}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Type a message"
          value={message}
          onChangeText={setMessage}
        />
        <AppButton label="Send" onPress={() => handleSend()} />
      </View>
      {currentRole === 'craftsman' && (
        <View style={styles.quickActions}>
          <AppButton
            label="Send €120 offer"
            onPress={() => handleSend({ text: 'I can complete this for €120.', offerPriceEUR: 120 })}
          />
          <AppButton
            label="Propose slots"
            onPress={() => handleSend({
              text: 'Here are some times that work for me.',
              proposedSlots: ['2025-10-28 14:00', '2025-10-29 09:00'],
            })}
          />
        </View>
      )}
    </AppContainer>
  );
};

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  messageRow: {
    marginBottom: 12,
    flexDirection: 'row',
  },
  messageRowLeft: {
    justifyContent: 'flex-start',
  },
  messageRowRight: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  bubbleMine: {
    backgroundColor: colors.primaryBlue,
  },
  bubbleTheirs: {
    backgroundColor: '#FFFFFF',
  },
  messageText: {
    color: '#FFFFFF',
  },
  messageTextTheirs: {
    color: colors.textDark,
  },
  offerText: {
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  offerTextTheirs: {
    color: colors.primaryBlue,
  },
  slotWrap: {
    gap: 8,
  },
  slotButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  slotText: {
    color: colors.primaryBlue,
    fontWeight: '600',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  quickActions: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 8,
  },
  confirmedBanner: {
    backgroundColor: '#E0F2FE',
    padding: 12,
    alignItems: 'center',
  },
  bannerText: {
    color: colors.primaryBlue,
    fontWeight: '600',
  },
});

export default ChatScreen;
