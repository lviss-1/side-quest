import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { QuestStatus, Screen } from '../enums';
import { getRankCaption } from '../quests';
import { colors, fonts, sharedStyles } from '../theme';

export default function BoardScreen({
  currentQuest,
  totalXp,
  rankInfo,
  isRolling,
  showFallbackNotice,
  onRoll,
  changeScreen,
}) {
  const isAccepted = currentQuest?.status === QuestStatus.ACCEPTED;

  const renderRollAction = () => {
    if (isRolling) {
      return <ActivityIndicator color={colors.accent} style={styles.spinner} />;
    }
    if (isAccepted) {
      return (
        <Text style={styles.hint}>
          Finish your active quest before rolling a new one.
        </Text>
      );
    }
    if (!currentQuest) {
      return (
        <Pressable
          style={({ pressed }) => [
            sharedStyles.primaryButton,
            sharedStyles.cornersB,
            pressed && sharedStyles.pressed,
          ]}
          onPress={onRoll}
        >
          <Text style={sharedStyles.primaryButtonText}>Roll a new quest</Text>
        </Pressable>
      );
    }
    return (
      <Pressable
        style={({ pressed }) => [
          sharedStyles.textButton,
          pressed && sharedStyles.pressed,
        ]}
        onPress={onRoll}
      >
        <Text style={sharedStyles.textButtonText}>Roll a new quest</Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={[sharedStyles.screenTitle, styles.title]}>
        Side Quest Log
      </Text>

      <View style={styles.rankRow}>
        <Text style={styles.rank}>{rankInfo.rank}</Text>
        <Text style={styles.xp}>{totalXp} xp</Text>
      </View>
      <View style={styles.barTrack}>
        <View
          style={[styles.barFill, { width: `${rankInfo.progress * 100}%` }]}
        />
      </View>
      <Text style={styles.caption}>{getRankCaption(totalXp, rankInfo)}</Text>

      {currentQuest ? (
        <View style={[styles.questCard, sharedStyles.cornersA]}>
          <Text style={styles.questTitle}>{currentQuest.activity}</Text>
          <View style={sharedStyles.chipRow}>
            <Text style={[sharedStyles.chip, sharedStyles.capitalize]}>
              {currentQuest.difficulty}
            </Text>
            <Text style={sharedStyles.chip}>+{currentQuest.xp} xp</Text>
          </View>
        </View>
      ) : (
        <Text style={styles.empty}>No quest yet. Roll one to get started.</Text>
      )}

      {showFallbackNotice && (
        <Text style={styles.notice}>
          Couldn't reach the quest server. This one's from the backup list.
        </Text>
      )}

      <View style={styles.actions}>
        {currentQuest && (
          <Pressable
            style={({ pressed }) => [
              sharedStyles.primaryButton,
              sharedStyles.cornersC,
              pressed && sharedStyles.pressed,
            ]}
            onPress={() => changeScreen(Screen.DETAIL)}
          >
            <Text style={sharedStyles.primaryButtonText}>
              {isAccepted ? 'Continue quest' : 'Open quest'}
            </Text>
          </Pressable>
        )}
        {renderRollAction()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 12 },
  title: { marginBottom: 20 },
  rankRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  rank: { fontFamily: fonts.hand, fontSize: 22, color: colors.text },
  xp: { fontFamily: fonts.hand, fontSize: 22, color: colors.text },
  barTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accentDark,
    overflow: 'hidden',
  },
  barFill: { height: '100%', backgroundColor: colors.gold },
  caption: {
    fontFamily: fonts.hand,
    fontSize: 16,
    color: colors.muted,
    marginTop: 6,
    marginBottom: 24,
  },
  questCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    padding: 20,
  },
  questTitle: {
    fontFamily: fonts.hand,
    fontSize: 27,
    color: colors.text,
    marginBottom: 12,
  },
  empty: { fontFamily: fonts.hand, fontSize: 20, color: colors.muted },
  notice: {
    fontFamily: fonts.hand,
    fontSize: 16,
    color: colors.muted,
    marginTop: 12,
  },
  actions: { marginTop: 'auto', paddingBottom: 16, gap: 8 },
  hint: {
    fontFamily: fonts.hand,
    fontSize: 16,
    color: colors.muted,
    textAlign: 'center',
  },
  spinner: { paddingVertical: 8 },
});
