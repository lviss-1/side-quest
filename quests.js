import { Difficulty, QuestStatus, Rank } from './enums';

const BORED_API_URL = 'https://bored-api.appbrewery.com/random';

const FALLBACK_ACTIVITIES = [
  {
    key: 'fallback-walk',
    activity: 'Go for a walk somewhere new',
    type: 'relaxation',
    participants: 1,
    duration: 'minutes',
  },
  {
    key: 'fallback-recipe',
    activity: 'Cook a recipe you have never made',
    type: 'cooking',
    participants: 1,
    duration: 'hours',
  },
  {
    key: 'fallback-letter',
    activity: 'Write a letter to a friend',
    type: 'social',
    participants: 1,
    duration: 'minutes',
  },
  {
    key: 'fallback-instrument',
    activity: 'Learn to play a new instrument',
    type: 'music',
    participants: 1,
    duration: 'weeks',
  },
  {
    key: 'fallback-volunteer',
    activity: 'Volunteer at a local food bank',
    type: 'charity',
    participants: 2,
    duration: 'hours',
  },
];

const XP_BY_DIFFICULTY = {
  [Difficulty.EASY]: 10,
  [Difficulty.MEDIUM]: 25,
  [Difficulty.HARD]: 50,
};

const RANK_LEVELS = [
  { rank: Rank.NOVICE, minXp: 0 },
  { rank: Rank.ADVENTURER, minXp: 30 },
  { rank: Rank.VETERAN, minXp: 80 },
  { rank: Rank.LEGEND, minXp: 150 },
];

export const getDifficulty = duration => {
  switch (duration) {
    case 'minutes':
      return Difficulty.EASY;
    case 'hours':
      return Difficulty.MEDIUM;
    case 'days':
    case 'weeks':
      return Difficulty.HARD;
    default:
      return Difficulty.MEDIUM;
  }
};

export const getXp = difficulty => XP_BY_DIFFICULTY[difficulty];

export const buildQuest = apiActivity => {
  const difficulty = getDifficulty(apiActivity.duration);
  return {
    id: `${apiActivity.key}-${Date.now()}`,
    activity: apiActivity.activity,
    type: apiActivity.type,
    participants: apiActivity.participants,
    difficulty,
    status: QuestStatus.AVAILABLE,
    xp: getXp(difficulty),
    acceptedAt: null,
    completedAt: null,
    proof: null,
  };
};

export const fetchRandomQuest = async () => {
  const response = await fetch(BORED_API_URL);
  if (!response.ok) {
    throw new Error(`Bored API responded with status ${response.status}`);
  }

  const data = await response.json();
  if (!data.activity) {
    throw new Error('Bored API response is missing an activity');
  }

  return buildQuest(data);
};

export const getFallbackQuest = () => {
  const index = Math.floor(Math.random() * FALLBACK_ACTIVITIES.length);
  return buildQuest(FALLBACK_ACTIVITIES[index]);
};

export const getTotalXp = quests =>
  quests
    .filter(quest => quest.status === QuestStatus.COMPLETED)
    .reduce((sum, quest) => sum + quest.xp, 0);

export const getRankInfo = totalXp => {
  const currentIndex = RANK_LEVELS.findLastIndex(
    level => totalXp >= level.minXp,
  );
  const current = RANK_LEVELS[currentIndex];
  const next = RANK_LEVELS[currentIndex + 1];

  if (!next) {
    return { rank: current.rank, nextRank: null, nextAt: null, progress: 1 };
  }

  return {
    rank: current.rank,
    nextRank: next.rank,
    nextAt: next.minXp,
    progress: (totalXp - current.minXp) / (next.minXp - current.minXp),
  };
};

export const getRankCaption = (totalXp, rankInfo) =>
  rankInfo.nextRank
    ? `${rankInfo.nextAt - totalXp} xp to ${rankInfo.nextRank}`
    : 'Max rank';

export const formatCoordinates = (lat, lng) =>
  `${lat.toFixed(4)}, ${lng.toFixed(4)}`;

export const getParticipantsLabel = participants =>
  participants === 1 ? '1 person' : `${participants} people`;
