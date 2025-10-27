import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppButton, AppCard, AppContainer, colors } from '../../components/Styled';
import { useAppContext } from '../../context/AppContext';
import { Review } from '../../types';

export type ReviewScreenNavigationProp = NativeStackNavigationProp<any>;

export const ReviewScreen: React.FC<{ navigation: ReviewScreenNavigationProp }> = ({ navigation }) => {
  const { setReviews } = useAppContext();
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    const newReview: Review = {
      id: `review-${Date.now()}`,
      craftsmanId: 'craftsman-1',
      customerId: 'customer-1',
      stars,
      comment,
      createdAt: Date.now(),
    };
    setReviews(prev => [newReview, ...prev]);
    navigation.goBack();
  };

  return (
    <AppContainer>
      <AppCard>
        <Text style={styles.title}>Rate your experience</Text>
        <View style={styles.starRow}>
          {[1, 2, 3, 4, 5].map(num => (
            <Text
              key={num}
              style={[styles.star, num <= stars ? styles.starSelected : styles.starUnselected]}
              onPress={() => setStars(num)}
            >
              ★
            </Text>
          ))}
        </View>
        <Text style={styles.label}>Write a short review</Text>
        <TextInput
          style={styles.input}
          placeholder="Share your feedback"
          value={comment}
          onChangeText={setComment}
          multiline
        />
        <AppButton label="Submit Review" onPress={handleSubmit} />
      </AppCard>
    </AppContainer>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 16,
  },
  starRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  star: {
    fontSize: 32,
    paddingHorizontal: 4,
  },
  starSelected: {
    color: colors.accentOrange,
  },
  starUnselected: {
    color: '#CBD5E1',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textDark,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#FFFFFF',
    minHeight: 120,
    marginBottom: 20,
  },
});

export default ReviewScreen;
