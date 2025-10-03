import customFetch from "../utils/customFetch";

export const sectionalTestModeLoader = async ({ params }) => {
  const topic = params.topic.toLowerCase();

  const computerTopics = [
    "fundamentals of computer",
    "computer languages & software",
    "ms office & its application",
    "internet & network",
    "computer shortcut keys",
    "computer awareness",
  ];
  const englishTopics = [
    "grammar",
    "vocabulary",
    "reading comprehension",
    "sentence correction",
    "english language",
    "comprehension",
    "word swap & rearrangement",
    "sentence rearrangement",
    "match the column",
    "sentence fillers with words",
    "spotting sentence based errors",
    "spotting spelling error detection",
    "synonyms & antonyms",
    "english test",
  ];
  const reasoningTopics = [
    "miscellaneous topics",
    "seating arrangements",
    "puzzles",
  ];
  const aptitudeTopics = [
    "speed math",
    "arithmetic",
    "mensuration",
    "data interpretation",
  ];

  let apiEndpoint;
  if (
    computerTopics.some(
      (ct) =>
        topic.includes(ct.toLowerCase()) || ct.toLowerCase().includes(topic)
    )
  ) {
    apiEndpoint = `/sectional-test/sectional-computer/all`;
  } else if (
    englishTopics.some(
      (et) =>
        topic.includes(et.toLowerCase()) || et.toLowerCase().includes(topic)
    )
  ) {
    apiEndpoint = `/sectional-test/sectional-english/all`;
  } else if (
    reasoningTopics.some(
      (rt) =>
        topic.includes(rt.toLowerCase()) || rt.toLowerCase().includes(topic)
    )
  ) {
    apiEndpoint = `/sectional-test/sectional-reasoning/all`;
  } else {
    apiEndpoint = `/sectional-test/sectional-aptitude/all`;
  }

  const res = await customFetch(apiEndpoint);
  return res;
};