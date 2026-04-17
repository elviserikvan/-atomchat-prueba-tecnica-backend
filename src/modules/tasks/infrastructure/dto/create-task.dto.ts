import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { TaskStatus } from '../../domain/contracts/task-status.contract';

export class CreateTaskDto {
  @IsString()
  @MinLength(1)
  @ApiProperty({ example: 'Prepare demo' })
  title: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    example: 'Prepare the feature demo before 6pm',
    required: false,
  })
  description?: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  @ApiProperty({
    enum: TaskStatus,
    example: TaskStatus.CREATED,
    required: false,
  })
  status?: TaskStatus;
}
