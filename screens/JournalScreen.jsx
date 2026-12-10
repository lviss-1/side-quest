import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { QuestStatus } from '../enums';
import { formatCoordinates, getRankCaption } from '../quests';
import { colors, fonts, sharedStyles } from '../theme';

const formatCompletedDate = isoString =>
  new Date(isoString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

const capitalizeFirst = word => word.charAt(0).toUpperCase() + word.slice(1);

export default function JournalScreen({ quests, totalXp, rankInfo }) {
  const completedQuests = quests.filter(
    quest => quest.status === QuestStatus.COMPLETED,
  );

  return (
    <View style={styles.container}>
      <Text style={[sharedStyles.screenTitle, styles.title]}>Journal</Text>

      <View style={[styles.rankCard, sharedStyles.cornersB]}>
        <View style={styles.rankRow}>
          <Text style={styles.rankName}>{rankInfo.rank}</Text>
          <Text style={styles.rankXp}>{totalXp} xp</Text>
        </View>
        <View style={styles.barTrack}>
          <View
            style={[styles.barFill, { width: `${rankInfo.progress * 100}%` }]}
          />
        </View>
        <Text style={styles.rankCaption}>
          {getRankCaption(totalXp, rankInfo)}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Completed quests ({completedQuests.length})
      </Text>

      {completedQuests.length === 0 ? (
        <Text style={styles.empty}>
          Quests you complete show up here with their photo.
        </Text>
      ) : (
        <ScrollView style={[styles.list, sharedStyles.cornersA]}>
          {completedQuests.map((quest, index) => (
            <View
              key={quest.id}
              style={[styles.row, index > 0 && styles.rowDivider]}
            >
              <Image
                source={{ uri: quest.proof?.photoUri }}
                style={styles.thumbnail}
              />
              <View style={styles.rowText}>
                <Text style={styles.rowTitle} numberOfLines={2}>
                  {quest.activity}
                </Text>
                <Text style={styles.rowMeta}>
                  {capitalizeFirst(quest.difficulty)} quest on{' '}
                  {formatCompletedDate(quest.completedAt)}
                </Text>
                {typeof quest.proof?.lat === 'number' && (
                  <Text style={styles.rowMeta}>
                    {formatCoordinates(quest.proof.lat, quest.proof.lng)}
                  </Text>
                )}
              </View>
              <Text style={styles.rowXp}>+{quest.xp}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 12 },
  title: { marginBottom: 20 },
  rankCard: {
    backgroundColor: colors.accent,
    padding: 20,
    marginBottom: 28,
  },
  rankRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  rankName: { fontFamily: fonts.hand, fontSize: 34, color: colors.card },
  rankXp: { fontFamily: fonts.hand, fontSize: 22, color: colors.card },
  barTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accentDark,
    overflow: 'hidden',
  },
  barFill: { height: '100%', backgroundColor: colors.gold },
  rankCaption: {
    fontFamily: fonts.hand,
    fontSize: 16,
    color: colors.card,
    marginTop: 8,
  },
  sectionTitle: {
    fontFamily: fonts.hand,
    fontSize: 24,
    color: colors.text,
    marginBottom: 12,
  },
  empty: { fontFamily: fonts.hand, fontSize: 20, color: colors.muted },
  list: {
    flexGrow: 0,
    flexShrink: 1,
    backgroundColor: colors.card,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
  },
  rowDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  thumbnail: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.background,
  },
  rowText: { flex: 1 },
  rowTitle: { fontFamily: fonts.hand, fontSize: 20, color: colors.text },
  rowMeta: {
    fontFamily: fonts.hand,
    fontSize: 16,
    color: colors.muted,
    marginTop: 2,
  },
  rowXp: { fontFamily: fonts.hand, fontSize: 22, color: colors.text },
});
