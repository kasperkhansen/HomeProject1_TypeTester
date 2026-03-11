// Common English words for typing tests (200 unique words)
export const WORDS = [
  'the', 'be', 'of', 'and', 'a', 'to', 'in', 'he', 'have', 'it',
  'that', 'for', 'they', 'with', 'as', 'not', 'on', 'she', 'at', 'by',
  'this', 'we', 'you', 'do', 'but', 'from', 'or', 'which', 'one', 'would',
  'all', 'will', 'there', 'say', 'who', 'make', 'when', 'can', 'more', 'if',
  'no', 'out', 'so', 'up', 'into', 'any', 'her', 'than', 'his', 'could',
  'then', 'them', 'these', 'what', 'about', 'their', 'some', 'other', 'time', 'now',
  'only', 'just', 'over', 'such', 'after', 'most', 'very', 'through', 'where', 'much',
  'before', 'right', 'still', 'mean', 'back', 'same', 'two', 'think', 'well', 'also',
  'way', 'even', 'new', 'first', 'because', 'our', 'work', 'year', 'own', 'see',
  'long', 'get', 'come', 'take', 'want', 'use', 'find', 'give', 'tell', 'down',
  'many', 'should', 'may', 'must', 'thing', 'those', 'life', 'being', 'old', 'while',
  'world', 'high', 'might', 'place', 'under', 'number', 'again', 'hand', 'part', 'great',
  'every', 'small', 'large', 'next', 'never', 'without', 'point', 'home', 'here', 'between',
  'both', 'often', 'each', 'last', 'left', 'call', 'day', 'few', 'set', 'need',
  'kind', 'off', 'show', 'three', 'end', 'put', 'another', 'head', 'turn', 'keep',
  'let', 'begin', 'seem', 'got', 'run', 'going', 'know', 'line', 'made', 'too',
  'good', 'man', 'little', 'us', 'your', 'did', 'my', 'been', 'has', 'its',
  'people', 'only', 'way', 'fact', 'over', 'name', 'very', 'just', 'form', 'sentence',
  'help', 'low', 'different', 'move', 'change', 'picture', 'try', 'once', 'animal', 'mother',
  'near', 'build', 'self', 'earth', 'father', 'country', 'always', 'school', 'thought', 'away'
];

export function getRandomWords(count) {
  const shuffled = [...WORDS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
