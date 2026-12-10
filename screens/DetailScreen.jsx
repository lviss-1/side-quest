import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { QuestStatus, Screen } from '../enums';
import { getParticipantsLabel } from '../quests';
import { colors, fonts, sharedStyles } from '../theme';

const TAPS_TO_ACCEPT = 3;
const TAP_RESET_MS = 600;

export default function DetailScreen({ quest, onAccept, changeScreen }) {
  const tapCount = useRef(0);
  const resetTimer = useRef(null);
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    return () => clearTimeout(resetTimer.current);
  }, []);

  const handleTap = () => {
    tapCount.current += 1;
    clearTimeout(resetTimer.current);

    if (tapCount.current >= TAPS_TO_ACCEPT) {
      tapCount.current = 0;
      setDisplayCount(0);
      onAccept();
      return;
    }

    setDisplayCount(tapCount.current);
    resetTimer.current = setTimeout(() => {
      tapCount.current = 0;
      setDisplayCount(0);
    }, TAP_RESET_MS);
  };

  const isAccepted = quest.status === QuestStatus.ACCEPTED;

  return (
    <View style={styles.container}>
      <Pressable
        style={sharedStyles.backLink}
        onPress={() => changeScreen(Screen.BOARD)}
      >
        <Text style={sharedStyles.textButtonText}>‹ Board</Text>
      </Pressable>

      <Text style={[sharedStyles.screenTitle, styles.title]}>
        {quest.activity}
      </Text>

      <View style={[sharedStyles.chipRow, styles.chipRow]}>
        <Text style={[sharedStyles.chip, styles.chip, sharedStyles.capitalize]}>
          {quest.type}
        </Text>
        <Text style={[sharedStyles.chip, styles.chip]}>
          {getParticipantsLabel(quest.participants)}
        </Text>
        <Text style={[sharedStyles.chip, styles.chip, sharedStyles.capitalize]}>
          {quest.difficulty}
        </Text>
        <Text style={[sharedStyles.chip, styles.chip]}>+{quest.xp} xp</Text>
      </View>

      {isAccepted ? (
        <View style={[styles.acceptedPanel, sharedStyles.cornersB]}>
          <Text style={styles.acceptedTitle}>Quest accepted</Text>
          <Text style={styles.acceptedBody}>
            Take a photo when you're done to earn {quest.xp} xp.
          </Text>
        </View>
      ) : (
        <Pressable
          style={[styles.tapZone, sharedStyles.cornersB]}
          onPress={handleTap}
        >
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
      )}

      {isAccepted && (
        <Pressable
          style={({ pressed }) => [
            sharedStyles.primaryButton,
            sharedStyles.cornersC,
            styles.proveButton,
            pressed && sharedStyles.pressed,
          ]}
          onPress={() => changeScreen(Screen.PROOF)}
        >
          <Text style={sharedStyles.primaryButtonText}>Prove it</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20 },
  title: { marginBottom: 16 },
  chipRow: { marginBottom: 24 },
  chip: { backgroundColor: colors.card },
  tapZone: {
    backgroundColor: colors.card,
    borderColor: colors.accent,
    borderStyle: 'dashed',
    borderWidth: 2,
    paddingVertical: 48,
    alignItems: 'center',
  },
  tapPrompt: {
    fontFamily: fonts.hand,
    fontSize: 26,
    color: colors.text,
    marginBottom: 20,
  },
  dotRow: { flexDirection: 'row', gap: 16 },
  dot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.accent,
  },
  dotFilled: { backgroundColor: colors.accent },
  acceptedPanel: {
    backgroundColor: colors.successSoft,
    padding: 20,
  },
  acceptedTitle: {
    fontFamily: fonts.hand,
    fontSize: 26,
    color: colors.text,
    marginBottom: 4,
  },
  acceptedBody: { fontFamily: fonts.hand, fontSize: 20, color: colors.text },
  proveButton: { marginTop: 'auto', marginBottom: 16 },
});
