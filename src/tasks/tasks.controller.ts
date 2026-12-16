import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';

@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService){}

    @Get()
    findAll(@Query('isCompleted') isCompleted?: string){
        return this.tasksService.findAll(isCompleted)
    }

    @Post()
    create(@Body() createTaskDto: CreateTaskDto){
        return this.tasksService.create(createTaskDto)
    }
}
