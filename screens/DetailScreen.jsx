import { Button, Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../enums';
import { getParticipantsLabel } from '../quests';
import { colors } from '../theme';

const TAPS_TO_ACCEPT = 3;

export default function DetailScreen({ quest, changeScreen }) {
  const displayCount = 0;

  return (
    <View style={styles.container}>
      <View style={styles.backLink}>
        <Button
          title="‹ Board"
          color={colors.accent}
          onPress={() => changeScreen(Screen.BOARD)}
        />
      </View>

      <Text style={styles.title}>{quest.activity}</Text>

      <View style={styles.chipRow}>
        <Text style={[styles.chip, styles.capitalize]}>{quest.type}</Text>
        <Text style={styles.chip}>
          {getParticipantsLabel(quest.participants)}
        </Text>
        <Text style={[styles.chip, styles.capitalize]}>{quest.difficulty}</Text>
        <Text style={styles.chip}>+{quest.xp} xp</Text>
      </View>

      <Pressable style={styles.tapZone}>
        <Text style={styles.tapPrompt}>Tap 3 times to accept</Text>
        <View style={styles.dotRow}>
          {Array.from({ length: TAPS_TO_ACCEPT }, (_, index) => (
            <View
              key={index}
              style={[styles.dot, index < displayCount && styles.dotFilled]}
            />
          ))}
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  backLink: {
    alignItems: 'flex-start',
    marginLeft: -8,
    marginBottom: 8,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  chip: {
    fontSize: 13,
    color: colors.text,
    backgroundColor: colors.card,
    borderRadius: 8,
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  capitalize: {
    textTransform: 'capitalize',
  },
  tapZone: {
    backgroundColor: colors.card,
    borderColor: colors.accent,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderRadius: 16,
    paddingVertical: 48,
    alignItems: 'center',
  },
  tapPrompt: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 20,
  },
  dotRow: {
    flexDirection: 'row',
    gap: 16,
  },
  dot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.accent,
  },
  dotFilled: {
    backgroundColor: colors.accent,
  },
});
