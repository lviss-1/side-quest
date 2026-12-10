import AsyncStorage from '@react-native-async-storage/async-storage';

const QUESTS_KEY = 'sideQuestLog.quests';

export const loadQuests = async () => {
  try {
    const stored = await AsyncStorage.getItem(QUESTS_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveQuests = async quests => {
  try {
    await AsyncStorage.setItem(QUESTS_KEY, JSON.stringify(quests));
    return true;
  } catch {
    return false;
  }
};
