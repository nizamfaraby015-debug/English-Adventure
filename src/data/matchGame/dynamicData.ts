import { topicsWorld1 } from '../world1';
import { topicsWorld2 } from '../world2';
import { topicsWorld3 } from '../world3';
import { topicsWorld4 } from '../world4';
import { topicsWorld5 } from '../world5';
import { topicsWorld6 } from '../world6';

const allTopics: Record<string, Record<string, {en: string, id: string}[]>> = {
  1: topicsWorld1,
  2: topicsWorld2,
  3: topicsWorld3,
  4: topicsWorld4,
  5: topicsWorld5,
  6: topicsWorld6,
};

export const generateStageData = (classId: number, levelId: string, stage: number) => {
  const dictionary = allTopics[classId]?.[levelId] || allTopics[1]['Animals'];
  
  // Create a seeded random function based on the level (so the shuffle is consistent for this level)
  let seed = classId * 1000 + levelId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  // Shuffle the dictionary consistently for this level
  const shuffled = [...dictionary];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Pick 5 items for the current stage
  const pairs = [];
  const startIndex = (stage - 1) * 5;
  
  for (let i = 0; i < 5; i++) {
    // Wrap around if we exceed the dictionary length
    const index = (startIndex + i) % shuffled.length;
    pairs.push(shuffled[index]);
  }
  
  return {
    stage,
    pairs
  };
};

export const getDictionaryLength = (classId: number, levelId: string) => {
  const dictionary = allTopics[classId]?.[levelId] || allTopics[1]['Animals'];
  return dictionary.length;
};
