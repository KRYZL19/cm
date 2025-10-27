import React, { useMemo, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppButton, AppCard, AppContainer, colors } from '../../components/Styled';
import { useAppContext } from '../../context/AppContext';
import { ChatThread, JobRequest } from '../../types';

export const SwipeJobsScreen: React.FC = () => {
  const { jobRequests, setJobRequests, setChats, chats } = useAppContext();
  const navigation = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const openJobs = useMemo(() => jobRequests.filter(job => job.status === 'open'), [jobRequests]);
  const currentJob = openJobs[currentIndex];

  const goToNextJob = () => {
    setCurrentIndex(prev => (prev + 1) % (openJobs.length === 0 ? 1 : openJobs.length));
  };

  const ensureChat = (job: JobRequest, priority = false) => {
    let chatId = `chat-${job.id}-${job.customerId}`;
    const existing = chats.find(c => c.id === chatId);
    if (existing) {
      if (priority && !existing.priority) {
        setChats(prev => prev.map(c => (c.id === existing.id ? { ...c, priority: true } : c)));
      }
      return existing.id;
    }

    const newChat: ChatThread = {
      id: chatId,
      jobId: job.id,
      customerId: job.customerId,
      craftsmanId: 'craftsman-1',
      priority,
      messages: [
        {
          id: `msg-${Date.now()}`,
          fromUserId: 'craftsman-1',
          toUserId: job.customerId,
          timestamp: Date.now(),
          text: 'Thanks for your request! I would love to help. Let\'s chat about details.',
        },
      ],
    };
    setChats(prev => [newChat, ...prev]);
    return newChat.id;
  };

  const handleAccept = (priority = false) => {
    if (!currentJob) return;
    setJobRequests(prev =>
      prev.map(job =>
        job.id === currentJob.id ? { ...job, status: 'matched', priority } : job
      )
    );
    const chatId = ensureChat(currentJob, priority);
    navigation.navigate('Chat' as never, { chatId } as never);
  };

  if (!currentJob) {
    return (
      <AppContainer>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>You are all caught up!</Text>
          <Text style={styles.emptySubtitle}>New job requests will appear here as soon as they arrive.</Text>
        </View>
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <Text style={styles.header}>Nearby job requests</Text>
      <AppCard>
        <Image source={{ uri: currentJob.media[0] }} style={styles.media} />
        <Text style={styles.title}>{currentJob.title}</Text>
        <Text style={styles.region}>{currentJob.region}</Text>
        <Text style={styles.description}>{currentJob.description}</Text>
        <Text style={styles.infoLabel}>Size</Text>
        <Text style={styles.infoValue}>{currentJob.sizeInfo}</Text>
        {currentJob.materialsInfo ? (
          <>
            <Text style={styles.infoLabel}>Materials</Text>
            <Text style={styles.infoValue}>{currentJob.materialsInfo}</Text>
          </>
        ) : null}

        <View style={styles.actionsRow}>
          <AppButton label="Skip" variant="secondary" onPress={goToNextJob} />
          <AppButton label="Accept" onPress={() => handleAccept(false)} />
          <AppButton label="Superlike" onPress={() => handleAccept(true)} />
        </View>
      </AppCard>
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
  media: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textDark,
  },
  region: {
    color: colors.primaryBlue,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: colors.textMuted,
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textDark,
    marginTop: 8,
  },
  infoValue: {
    fontSize: 15,
    color: colors.textMuted,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.textMuted,
    textAlign: 'center',
  },
});

export default SwipeJobsScreen;
