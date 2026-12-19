import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { FilterTasksQueryDtoTs } from './dto/filter-tasks-query.dto.ts.js';

@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService){}

    @Get()
    findAll(@Query() filters: FilterTasksQueryDtoTs){
        return this.tasksService.findAll(filters)
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: string){
        return this.tasksService.findOne(id);
    }

    @Post()
    create(@Body() createTaskDto: CreateTaskDto){
        return this.tasksService.create(createTaskDto)
    }

    @Delete(':id')
        remove(@Param('id', ParseIntPipe) id: string){
            return this.tasksService.remove(id)
        }
    
}
