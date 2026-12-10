import { StyleSheet } from 'react-native';

export const colors = {
  background: '#F2F2F7',
  card: '#FFFFFF',
  text: '#1F1640',
  muted: '#6E6692',
  border: '#DDD5F0',
  accent: '#785DC8',
  accentDark: '#4B3A8C',
  accentSoft: '#E8E2F7',
  gold: '#F2B84B',
  success: '#3FA37C',
  successSoft: '#DDF2EA',
  error: '#C0392B',
};

export const sharedStyles = StyleSheet.create({
  screenTitle: {
    fontSize: 34,
    fontWeight: '700',
    color: colors.text,
  },
  backLink: {
    alignItems: 'flex-start',
    marginLeft: -8,
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.7,
  },
});
