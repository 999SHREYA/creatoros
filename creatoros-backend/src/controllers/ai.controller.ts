import { Task } from "../models/task.model";
import { summarizeTask, suggestNextSteps } from "../services/ai.service";

export const createTask = async (req:any, res:any) => {
  const { title, description } = req.body;

  // 1️⃣ Save task normally in DB
  const task = await Task.create({
    title,
    description,
    createdBy: req.user.id,
  });

  // 2️⃣ Call AI services
  const summary = await summarizeTask(description);
  const suggestions = await suggestNextSteps(description);

  // 3️⃣ Update task with AI fields
  task.aiSummary = summary;
  task.aiSuggestions = suggestions;
  await task.save();

  res.status(201).json(task);
};