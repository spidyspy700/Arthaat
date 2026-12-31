// The course: grammar first, in an order where each chapter uses only what came before it; then situations that use it all.
// Each chapter: name, number of lessons, what people take away, and the name in Marathi.
export const chapters = [
  ['Sentences and questions', 4, 'Where each word goes, “it” and “there”, and how to ask.', 'वाक्य आणि प्रश्न'],
  ['Tenses', 8, 'Past, present and future, and how to choose between them.', 'काळ'],
  ['Can, should, must, might', 4, 'Permission, advice, duty, and how sure you are.', 'शक्यता, सल्ला आणि बंधन'],
  ['A, an, the and quantities', 5, '“A” or “the”, “few” or “a few”, “much” or “many”.', 'कोणतं आणि किती'],
  ['Describing and comparing', 3, 'Adjectives, adverbs, and “better than”.', 'वर्णन आणि तुलना'],
  ['Prepositions and verb patterns', 5, '“In”, “on” and “at”, “to do” or “doing”, and phrasal verbs.', 'शब्दयोगी अव्ययं आणि क्रियापदांच्या जोड्या'],
  ['Passive and reported speech', 3, '“It was sent”, and “she said that…”.', 'कर्मणी प्रयोग आणि अप्रत्यक्ष कथन'],
  ['Joining sentences', 7, '“Because”, “although”, “who”, “which” and “if”.', 'जोडवाक्यं'],
  ['Emphasis and punctuation', 3, 'Stress the right part, and put commas where they help.', 'भर आणि विरामचिन्हं'],
  ['Emails and writing', 5, 'Emails, applications and reports that people read to the end.', 'ईमेल आणि लेखन'],
  ['Interviews, meetings and calls', 6, 'Answer, ask, explain and present with ease.', 'इंटरव्ह्यू, मीटिंग आणि कॉल'],
  ['Tone', 3, 'Refuse, remind and disagree politely.', 'योग्य सूर'],
  ['Following serials and songs', 2, 'Follow fast, everyday English, and what idioms really mean.', 'सीरियल आणि गाणी'],
  ['Style and humour', 2, 'Be brief, be exact and, when the moment is right, be funny.', 'शैली आणि विनोद'],
];
// The two halves of the course: name, Marathi name, first chapter.
export const halves = [['First, grammar', 'आधी व्याकरण', 1], ['Then, situations', 'मग प्रत्यक्ष वापर', 10]];

// The lessons that are ready, in order. An id is chapter-lesson. Drafts wait in lessons/drafts/.
export const lessons = [
  { id: '1-1', title: 'Word order' },
  { id: '1-2', title: '“It” and “there”' },
  { id: '1-3', title: 'Questions' },
  { id: '1-4', title: 'Test: sentences and questions' },
  { id: '2-1', title: 'Every day, or now' },
  { id: '2-2', title: 'Know, have, want' },
  { id: '2-3', title: 'Sent, or have sent' },
  { id: '2-4', title: 'Since and for' },
  { id: '2-5', title: 'Which happened first' },
  { id: '2-6', title: 'The future' },
  { id: '2-7', title: 'Telling a story' },
  { id: '2-8', title: 'Test: tenses' },
  { id: '3-1', title: 'Asking and offering' },
  { id: '3-2', title: 'Advice, rules and “don’t have to”' },
  { id: '3-3', title: 'How sure are you?' },
  { id: '3-4', title: 'Test: can, should, must' },
  { id: '4-1', title: '“A” or “the”' },
  { id: '4-2', title: 'When there’s no “the”' },
  { id: '4-3', title: 'Few, a few, much, many' },
  { id: '4-4', title: '“Is” or “are”' },
  { id: '4-5', title: 'Test: a, an, the and quantities' },
  { id: '5-1', title: 'Bored or boring, good or well' },
  { id: '5-2', title: 'Comparing' },
  { id: '5-3', title: 'Test: describing and comparing' },
  { id: '6-1', title: 'In, on, at' },
  { id: '6-2', title: 'With a small word, or without' },
  { id: '6-3', title: 'To do, or doing' },
  { id: '6-4', title: 'Two words, one meaning' },
  { id: '6-5', title: 'Test: prepositions and verb patterns' },
  { id: '7-1', title: 'When it doesn’t matter who' },
  { id: '7-2', title: 'He said, she asked' },
  { id: '7-3', title: 'Test: passive and reported speech' },
  { id: '8-1', title: 'Because, although' },
  { id: '8-2', title: 'Who, which, whose' },
  { id: '8-3', title: 'If it happens' },
  { id: '8-4', title: 'If it had happened' },
  { id: '8-5', title: 'Having read it, smiling' },
  { id: '8-6', title: 'Lists that match' },
  { id: '8-7', title: 'Test: joining sentences' },
  { id: '9-1', title: 'Stress the right part' },
  { id: '9-2', title: 'Commas and other marks' },
  { id: '9-3', title: 'Test: emphasis and punctuation' },
  { id: '10-1', title: 'A clear update' },
];
// People see one number: the lesson's place in the whole course, 1 to 60. Chapters have names only.
const before = (chapter) => chapters.slice(0, chapter).reduce((sum, [, count]) => sum + count, 0);
export const lessonNumber = (id) => { const [chapter, lesson] = id.split('-').map(Number); return before(chapter - 1) + lesson; };
export const lessonRange = (chapter) => [before(chapter) + 1, before(chapter + 1)]; // first and last lesson of a chapter, counted from 0
