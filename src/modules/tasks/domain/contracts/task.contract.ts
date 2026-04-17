import type { TaskEntity } from '../entities/task.entity';

export interface ITaskRepository {
  create(task: TaskEntity): Promise<TaskEntity>;
  findByUserId(userId: string): Promise<TaskEntity[]>;
  findById(id: string): Promise<TaskEntity | null>;
  update(task: TaskEntity): Promise<TaskEntity>;
  delete(id: string): Promise<void>;
}
