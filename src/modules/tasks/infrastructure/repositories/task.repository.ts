import { FIRESTORE_DB } from '@core/constants/injection-tokens';
import { Inject, Injectable } from '@nestjs/common';
import { Firestore } from 'firebase-admin/firestore';
import { ITaskRepository } from '../../domain/contracts/task.contract';
import { TaskStatus } from '../../domain/contracts/task-status.contract';
import { TaskEntity } from '../../domain/entities/task.entity';

type TaskDocument = {
  userId: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
};

@Injectable()
export class TaskRepository implements ITaskRepository {
  private readonly collectionName = 'tasks';

  constructor(
    @Inject(FIRESTORE_DB)
    private readonly firestore: Firestore,
  ) {}

  /**
   * Create a new task document in Firestore with the given task entity.
   *
   * @param {TaskEntity} task - Task entity to be created.
   * @returns {Promise<TaskEntity>} - Created task entity.
   */
  async create(task: TaskEntity): Promise<TaskEntity> {
    await this.firestore.collection(this.collectionName).doc(task.id).set({
      userId: task.userId,
      title: task.title,
      description: task.description,
      status: task.status,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    });

    return task;
  }

  /**
   * Retrieve all tasks created by a user with the given user ID.
   *
   * @param {string} userId - User ID to filter tasks by.
   * @returns {Promise<TaskEntity[]>} - List of tasks created by the user.
   */
  async findByUserId(userId: string): Promise<TaskEntity[]> {
    const snapshot = await this.firestore
      .collection(this.collectionName)
      .where('userId', '==', userId)
      .get();

    return snapshot.docs
      .map((document) => {
        const data = document.data() as TaskDocument;

        return TaskEntity.create({
          id: document.id,
          userId: data.userId,
          title: data.title,
          description: data.description,
          status: data.status ?? TaskStatus.CREATED,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
        });
      })
      .sort((firstTask, secondTask) =>
        secondTask.createdAt.localeCompare(firstTask.createdAt),
      );
  }

  /**
   * Retrieves a task entity with the given ID.
   *
   * @param {string} id - ID of the task to be retrieved.
   * @returns {Promise<TaskEntity | null>} - Retrieved task entity or null if not found.
   */
  async findById(id: string): Promise<TaskEntity | null> {
    const document = await this.firestore
      .collection(this.collectionName)
      .doc(id)
      .get();

    if (!document.exists) {
      return null;
    }

    const data = document.data() as TaskDocument;

    return TaskEntity.create({
      id: document.id,
      userId: data.userId,
      title: data.title,
      description: data.description,
      status: data.status ?? TaskStatus.CREATED,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  }

  /**
   * Updates a task document in Firestore with the given task entity.
   *
   * @param {TaskEntity} task - Task entity to be updated.
   * @returns {Promise<TaskEntity>} - Updated task entity.
   */
  async update(task: TaskEntity): Promise<TaskEntity> {
    await this.firestore.collection(this.collectionName).doc(task.id).update({
      title: task.title,
      description: task.description,
      status: task.status,
      updatedAt: task.updatedAt,
    });

    return task;
  }

  /**
   * Deletes a task document from Firestore with the given ID.
   *
   * @param {string} id - ID of the task to be deleted.
   * @returns {Promise<void>} - Resolves when the task is deleted.
   */
  async delete(id: string): Promise<void> {
    await this.firestore.collection(this.collectionName).doc(id).delete();
  }
}
