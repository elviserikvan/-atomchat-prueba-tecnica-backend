import { TASK_REPOSITORY } from '@core/constants/injection-tokens';
import {
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ITaskRepository } from '../../domain/contracts/task.contract';

@Injectable()
export class DeleteTaskUseCase {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly taskRepository: ITaskRepository,
  ) {}

  async execute(userId: string, id: string) {
    const currentTask = await this.taskRepository.findById(id);

    if (!currentTask) {
      throw new NotFoundException('Task not found');
    }

    if (currentTask.userId !== userId) {
      throw new ForbiddenException(
        'Task does not belong to the authenticated user',
      );
    }

    await this.taskRepository.delete(id);
  }
}
