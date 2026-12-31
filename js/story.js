// The start page's story: one day, four thoughts. Each is said in Marathi first, and then in the English it deserves.
// `at` is where the camera rests in the long drawing (js/film.js).
export const stops = [
  { at: 1080, when: 'Morning, at the bus stop', where: 'The bus is very late. A friend calls and asks, “Still waiting?”', mr: 'या बसची वाट बघता बघता माझे केस पांढरे झाले.', en: 'I’ve gone grey waiting for this bus.', you: 'That’s you, making people laugh.' },
  { at: 1750, when: 'Noon, in an interview', where: 'The interviewer says, “You don’t have much experience.”', mr: 'अनुभव कमी आहे, पण उत्सुकता भरपूर आहे.', en: 'I’m short on experience, but not on curiosity.', you: 'That’s you, winning someone over.' },
  { at: 2735, when: 'Evening, at the station', where: 'Your brother is leaving for a new job in another city.', mr: 'पोचलास, की फोन कर. तोपर्यंत मला झोप लागणार नाही.', en: 'Call me when you get there. I won’t sleep until you do.', you: 'That’s you, saying what you feel.' },
  { at: 3400, when: 'Night, at a family wedding', where: 'Somebody hands you the mic. Everyone is waiting.', mr: 'थोडक्यात बोलते. तुम्ही कशासाठी आलात, ते मला माहीत आहे: जेवणासाठी!', en: 'I’ll keep this short. I know what you’re really here for: dinner.', you: 'That’s you, and the whole room is listening.' },
];

// What people can do by the end of a chapter. Each is something real, not a grammar topic.
export const milestones = [
  { lesson: 4, art: 'envelope', can: 'Plan a weekend with friends in one clear message' },
  { lesson: 12, art: 'bubble', can: 'Tell a story and keep everyone listening' },
  { lesson: 42, art: 'fork', can: 'Say a long, complex thought in one smooth sentence' },
  { lesson: 47, art: 'paper', can: 'Write an email that gets a quick answer' },
  { lesson: 53, art: 'chair', can: 'Walk into an interview and enjoy the conversation' },
  { lesson: 60, art: 'mic', can: 'Make a room laugh, in English' },
];
export const nextMilestone = (done) => milestones.find((m) => m.lesson > done);

const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => x * x * (3 - 2 * x);
// t counts the stops: 0 is the opening, 1 the first stop. The camera rests for the first part of each, then travels.
export function camera(t, points) {
  const k = Math.min(points.length - 1, Math.floor(t)), rest = k ? 0.56 : 0.12;
  if (k === points.length - 1) return points[k];
  return points[k] + (points[k + 1] - points[k]) * ease(clamp((t - k - rest) / (0.98 - rest)));
}
// On a phone the story is swiped: p counts the slides, and the camera follows the finger from one stop to the next.
export function glide(p, points) {
  const k = Math.min(points.length - 2, Math.floor(p));
  return points[k] + (points[k + 1] - points[k]) * ease(clamp(p - k));
}
// Each slide then plays by itself up to its own point. `played` holds how far each has got, so nothing jumps while swiping either way.
export function moment(p, played) {
  const k = Math.min(played.length - 2, Math.floor(p)), f = p - k;
  return (k + played[k]) * (1 - f) + (k + 1 + played[k + 1]) * f;
}
export const playsTo = [0, 0.6, 0.6, 0.5, 0.6, 0];
// How visible the words of stop k are at t. Words of two stops never overlap.
export const shown = (t, k, last) => Math.min(k ? clamp((t - k + 0.12) / 0.12) : 1, k === last ? 1 : clamp((k + (k ? 0.68 : 0.3) - t) / 0.1));
export const between = (t, a, b) => clamp((t - a) / (b - a));
