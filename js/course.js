// The course: grammar first, in an order where each chapter uses only what came before it; then situations that use it all.
// Each chapter: name, number of half-hour parts, what people take away, and the name in Marathi.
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

// The lessons that are ready, in order. An id is chapter-part. Drafts wait in lessons/drafts/.
export const lessons = [
  { id: '1-1', title: 'Word order' },
  { id: '1-2', title: '“It” and “there”' },
  { id: '1-3', title: 'Questions' },
];
export const lessonNumber = (id) => id.split('-')[1];
