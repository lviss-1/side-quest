import { useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Screen } from './enums';
import { buildQuest, getRankInfo, getTotalXp } from './quests';
import { colors } from './theme';
import BoardScreen from './screens/BoardScreen';
import DetailScreen from './screens/DetailScreen';

const SAMPLE_QUEST = buildQuest({
  key: 'sample',
  activity: 'Learn to play a new instrument',
  type: 'music',
  participants: 1,
  duration: 'hours',
});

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
  const [currentQuest] = useState(SAMPLE_QUEST);
  const [quests] = useState([]);

  const changeScreen = newScreen => setCurrentScreen(newScreen);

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
            changeScreen={changeScreen}
          />
        );
      case Screen.DETAIL:
        return <DetailScreen quest={currentQuest} changeScreen={changeScreen} />;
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
      {renderCurrentScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

export default App;
