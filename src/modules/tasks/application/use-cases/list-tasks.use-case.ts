import { TASK_REPOSITORY } from '@core/constants/injection-tokens';
import { Inject, Injectable } from '@nestjs/common';
import { ITaskRepository } from '../../domain/contracts/task.contract';
import { TaskStatus } from '../../domain/contracts/task-status.contract';

@Injectable()
export class ListTasksUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(
    userId: string,
    filters: { status?: TaskStatus; page?: number; limit?: number },
  ) {
    const tasks = await this.taskRepository.findByUserId(userId);
    const filteredTasks = filters.status
      ? tasks.filter((task) => task.status === filters.status)
      : tasks;

    const page = filters.page ?? 1;
    const limit = filters.limit ?? 6;
    const total = filteredTasks.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const normalizedPage = Math.min(page, totalPages);
    const startIndex = (normalizedPage - 1) * limit;
    const items = filteredTasks.slice(startIndex, startIndex + limit);

    return {
      items,
      meta: {
        total,
        page: normalizedPage,
        limit,
        totalPages,
        status: filters.status ?? null,
      },
    };
  }
}
