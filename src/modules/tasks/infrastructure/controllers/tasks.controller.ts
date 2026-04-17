import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';
import { CreateTaskUseCase } from '../../application/use-cases/create-task.use-case';
import { DeleteTaskUseCase } from '../../application/use-cases/delete-task.use-case';
import { ListTasksUseCase } from '../../application/use-cases/list-tasks.use-case';
import { UpdateTaskUseCase } from '../../application/use-cases/update-task.use-case';
import { CreateTaskDto } from '../dto/create-task.dto';
import { ListTasksDto } from '../dto/list-tasks.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';

type AuthenticatedRequest = Request & {
  user: {
    sub: string;
    email: string;
  };
};

@ApiTags('tasks')
@Controller('tasks')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TasksController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly listTasksUseCase: ListTasksUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'List tasks for the authenticated user' })
  findAll(@Req() request: AuthenticatedRequest, @Query() query: ListTasksDto) {
    return this.listTasksUseCase.execute(request.user.sub, query);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new task for the authenticated user' })
  create(@Req() request: AuthenticatedRequest, @Body() payload: CreateTaskDto) {
    return this.createTaskUseCase.execute({
      ...payload,
      userId: request.user.sub,
    });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an existing task' })
  update(
    @Req() request: AuthenticatedRequest,
    @Param('id') id: string,
    @Body() payload: UpdateTaskDto,
  ) {
    return this.updateTaskUseCase.execute(request.user.sub, id, payload);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an existing task' })
  remove(@Req() request: AuthenticatedRequest, @Param('id') id: string) {
    return this.deleteTaskUseCase.execute(request.user.sub, id);
  }
}
