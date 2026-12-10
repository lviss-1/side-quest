import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from './enums';
import { colors } from './theme';

const TABS = [
  { screen: Screen.BOARD, label: 'Board' },
  { screen: Screen.JOURNAL, label: 'Journal' },
];

export default function TabBar({ currentScreen, changeScreen, bottomInset }) {
  return (
    <View style={[styles.bar, { paddingBottom: bottomInset }]}>
      {TABS.map(tab => {
        const isActive = tab.screen === currentScreen;
        return (
          <Pressable
            key={tab.screen}
            style={styles.tab}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            onPress={() => changeScreen(tab.screen)}
          >
            <Text style={[styles.label, isActive && styles.activeLabel]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  label: { fontSize: 15, fontWeight: '500', color: colors.muted },
  activeLabel: { fontWeight: '600', color: colors.accent },
});
