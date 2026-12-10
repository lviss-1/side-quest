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

export const fonts = {
  hand: 'PatrickHand-Regular',
};

export const sharedStyles = StyleSheet.create({
  screenTitle: {
    fontFamily: fonts.hand,
    fontSize: 40,
    color: colors.text,
  },
  backLink: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    marginBottom: 4,
  },
  textButton: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  textButtonText: {
    fontFamily: fonts.hand,
    fontSize: 20,
    color: colors.accent,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    fontFamily: fonts.hand,
    fontSize: 16,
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
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontFamily: fonts.hand,
    fontSize: 22,
    color: colors.card,
  },
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.7,
  },
  cornersA: {
    borderTopLeftRadius: 22,
    borderTopRightRadius: 30,
    borderBottomRightRadius: 18,
    borderBottomLeftRadius: 28,
  },
  cornersB: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 18,
    borderBottomRightRadius: 28,
    borderBottomLeftRadius: 20,
  },
  cornersC: {
    borderTopLeftRadius: 18,
    borderTopRightRadius: 26,
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 22,
  },
});
