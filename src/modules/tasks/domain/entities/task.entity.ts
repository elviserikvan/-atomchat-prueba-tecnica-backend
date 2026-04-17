import { TaskStatus } from '../contracts/task-status.contract';

export class TaskEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly title: string,
    public readonly description: string,
    public readonly status: TaskStatus,
    public readonly createdAt: string,
    public readonly updatedAt: string,
  ) {}

  /**
   * Create a new TaskEntity object with the given parameters.
   *
   * @param {Object} params - Object containing the parameters to create a new TaskEntity object.
   * @param {string} params.id - ID of the task.
   * @param {string} params.userId - ID of the user who created the task.
   * @param {string} params.title - Title of the task.
   * @param {string} [params.description] - Description of the task.
   * @param {TaskStatus} [params.status] - Current task status.
   * @param {string} [params.createdAt] - Timestamp when the task was created.
   * @param {string} [params.updatedAt] - Timestamp when the task was last updated.
   * @returns {TaskEntity} - New TaskEntity object.
   */
  static create(params: {
    id: string;
    userId: string;
    title: string;
    description?: string;
    status?: TaskStatus;
    createdAt?: string;
    updatedAt?: string;
  }): TaskEntity {
    const now = new Date().toISOString();

    return new TaskEntity(
      params.id,
      params.userId,
      params.title.trim(),
      params.description?.trim() ?? '',
      params.status ?? TaskStatus.CREATED,
      params.createdAt ?? now,
      params.updatedAt ?? now,
    );
  }

  /**
   * Updates the task with the given parameters.
   *
   * @param {Object} params - Object containing the parameters to update the task.
   * @param {string} [params.title] - Title of the task.
   * @param {string} [params.description] - Description of the task.
   * @param {TaskStatus} [params.status] - Current task status.
   * @returns {TaskEntity} - Updated task entity object.
   */
  update(params: {
    title?: string;
    description?: string;
    status?: TaskStatus;
  }): TaskEntity {
    return new TaskEntity(
      this.id,
      this.userId,
      params.title?.trim() ?? this.title,
      params.description?.trim() ?? this.description,
      params.status ?? this.status,
      this.createdAt,
      new Date().toISOString(),
    );
  }
}
