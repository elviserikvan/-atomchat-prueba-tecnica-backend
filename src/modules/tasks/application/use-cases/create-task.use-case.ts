import { TASK_REPOSITORY } from '@core/constants/injection-tokens';
import { Inject, Injectable } from '@nestjs/common';
import { ITaskRepository } from '../../domain/contracts/task.contract';
import { TaskStatus } from '../../domain/contracts/task-status.contract';
import { TaskEntity } from '../../domain/entities/task.entity';

@Injectable()
export class CreateTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(payload: {
    userId: string;
    title: string;
    description?: string;
    status?: TaskStatus;
  }) {
    const task = TaskEntity.create({
      id: crypto.randomUUID(),
      userId: payload.userId,
      title: payload.title,
      description: payload.description,
      status: payload.status,
    });

    return this.taskRepository.create(task);
  }
}
