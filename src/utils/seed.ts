import { ProblemModel } from '../models/index.js';

export const seedProblems = async (topics: any[]) => {
  try {
    const problems: any[] = [];
    topics.forEach(topic => {
      topic.categories.forEach((category: any) => {
        category.problems.forEach((problem: any) => {
          problems.push({
            _id: problem.id,
            title: problem.title,
            difficulty: problem.difficulty,
            url: problem.url,
            topic_name: topic.name,
            category_name: category.name
          });
        });
      });
    });

    for (const problem of problems) {
      await ProblemModel.findByIdAndUpdate(problem._id, problem, { upsert: true });
    }
    // console.log('Problems seeded successfully');
  } catch (err) {
    console.error('Error seeding problems:', err);
  }
};
