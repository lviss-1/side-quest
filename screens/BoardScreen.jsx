import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../enums';
import { getRankCaption } from '../quests';
import { colors } from '../theme';

export default function BoardScreen({
  currentQuest,
  totalXp,
  rankInfo,
  changeScreen,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Side Quest Log</Text>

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
        <View style={styles.questCard}>
          <Text style={styles.questTitle}>{currentQuest.activity}</Text>
          <View style={styles.chipRow}>
            <Text style={[styles.chip, styles.capitalize]}>
              {currentQuest.difficulty}
            </Text>
            <Text style={styles.chip}>+{currentQuest.xp} xp</Text>
          </View>
        </View>
      ) : (
        <Text style={styles.empty}>No quest yet. Roll one to get started.</Text>
      )}

      <View style={styles.actions}>
        {currentQuest && (
          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.pressed,
            ]}
            onPress={() => changeScreen(Screen.DETAIL)}
          >
            <Text style={styles.primaryButtonText}>Open quest</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 20,
  },
  rankRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  rank: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },
  xp: {
    fontSize: 17,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  barTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accentDark,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: colors.gold,
  },
  caption: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 6,
    marginBottom: 24,
  },
  questCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
  },
  questTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  chipRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    fontSize: 13,
    color: colors.text,
    backgroundColor: colors.background,
    borderRadius: 8,
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  capitalize: {
    textTransform: 'capitalize',
  },
  empty: {
    fontSize: 17,
    color: colors.muted,
  },
  actions: {
    marginTop: 'auto',
    paddingBottom: 16,
    gap: 8,
  },
  primaryButton: {
    backgroundColor: colors.accent,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.card,
  },
  pressed: {
    opacity: 0.7,
  },
});
