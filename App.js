import { useEffect, useState } from 'react';
import { ActivityIndicator, StatusBar, StyleSheet, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { QuestStatus, Screen } from './enums';
import {
  fetchRandomQuest,
  getFallbackQuest,
  getRankInfo,
  getTotalXp,
} from './quests';
import { loadQuests, saveQuests } from './storage';
import { colors } from './theme';
import BoardScreen from './screens/BoardScreen';
import DetailScreen from './screens/DetailScreen';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const insets = useSafeAreaInsets();
  const [currentScreen, setCurrentScreen] = useState(Screen.BOARD);
  const [currentQuest, setCurrentQuest] = useState(null);
  const [quests, setQuests] = useState([]);
  const [isRolling, setIsRolling] = useState(false);
  const [showFallbackNotice, setShowFallbackNotice] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const restoreQuests = async () => {
      const savedQuests = await loadQuests();
      setQuests(savedQuests);
      setCurrentQuest(
        savedQuests.find(quest => quest.status === QuestStatus.ACCEPTED) ??
          null,
      );
      setReady(true);
    };
    restoreQuests();
  }, []);

  useEffect(() => {
    if (ready) {
      saveQuests(quests);
    }
  }, [quests, ready]);

  const changeScreen = newScreen => setCurrentScreen(newScreen);

  const rollQuest = async () => {
    setIsRolling(true);
    setShowFallbackNotice(false);
    try {
      setCurrentQuest(await fetchRandomQuest());
    } catch {
      setShowFallbackNotice(true);
      setCurrentQuest(getFallbackQuest());
    } finally {
      setIsRolling(false);
    }
  };

  const acceptQuest = () => {
    const acceptedQuest = {
      ...currentQuest,
      status: QuestStatus.ACCEPTED,
      acceptedAt: new Date().toISOString(),
    };
    setCurrentQuest(acceptedQuest);
    setQuests(prev => [acceptedQuest, ...prev]);
  };

  const totalXp = getTotalXp(quests);
  const rankInfo = getRankInfo(totalXp);

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case Screen.BOARD:
        return (
          <BoardScreen
            currentQuest={currentQuest}
            totalXp={totalXp}
            rankInfo={rankInfo}
            isRolling={isRolling}
            showFallbackNotice={showFallbackNotice}
            onRoll={rollQuest}
            changeScreen={changeScreen}
          />
        );
      case Screen.DETAIL:
        return (
          <DetailScreen
            quest={currentQuest}
            onAccept={acceptQuest}
            changeScreen={changeScreen}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      {ready ? (
        renderCurrentScreen()
      ) : (
        <ActivityIndicator color={colors.accent} style={styles.loading} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loading: { flex: 1 },
});

export default App;
