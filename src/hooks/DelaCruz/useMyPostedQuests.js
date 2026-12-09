import { SAMPLE_CATEGORIES, SAMPLE_QUESTS } from '../../data/DelaCruz/quests.js'

export default function useOpenQuests() {
  return {
    quests: SAMPLE_QUESTS.filter((quest) => quest.status === 'OPEN'),
    categories: SAMPLE_CATEGORIES,
    loading: false,
    error: '',
  }
}