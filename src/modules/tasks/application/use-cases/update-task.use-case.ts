import { TASK_REPOSITORY } from '@core/constants/injection-tokens';
import {
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ITaskRepository } from '../../domain/contracts/task.contract';
import { TaskStatus } from '../../domain/contracts/task-status.contract';

@Injectable()
export class UpdateTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(
    userId: string,
    id: string,
    payload: { title?: string; description?: string; status?: TaskStatus },
  ) {
    const currentTask = await this.taskRepository.findById(id);

    if (!currentTask) {
      throw new NotFoundException('Task not found');
    }

    if (currentTask.userId !== userId) {
      throw new ForbiddenException(
        'Task does not belong to the authenticated user',
      );
    }

    return this.taskRepository.update(currentTask.update(payload));
  }
}
