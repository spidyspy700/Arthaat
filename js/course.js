// The twelve chapters: name, number of half-hour parts, and what they let a learner do.
export const chapters = [
  ['The sentence', 4, 'Build long sentences that never lose the reader.'],
  ['Time', 7, 'Say what happened, what’s happening and what has been going on, exactly.'],
  ['Certainty', 4, 'Sound sure when you’re sure, and careful when you’re not.'],
  ['Which one, how many', 5, 'Get “a”, “the” and “few” right without stopping to think.'],
  ['Describing and comparing', 3, 'Compare two offers, two designs or two results clearly.'],
  ['Words that go together', 5, 'Choose the pairs that sound natural, not translated.'],
  ['Complex sentences', 7, 'Put a reason, a condition and a contrast into one clear sentence.'],
  ['Emphasis and control', 5, 'Make the important part of a sentence stand out.'],
  ['Paragraphs', 4, 'Write a page that people read to the end.'],
  ['Tone', 5, 'Refuse, remind, apologise and disagree without losing goodwill.'],
  ['College to office', 6, 'Handle interviews, vivas, meetings and difficult emails.'],
  ['Style and wit', 5, 'Be exact, be brief and, when the moment is right, be funny.'],
];

// The lessons that are written, in order. An id is chapter-part.
export const lessons = [
  { id: '1-1', title: 'Place decides meaning' },
  { id: '1-2', title: 'Questions inside sentences' },
];
export const lessonNumber = (id) => id.split('-')[1];
