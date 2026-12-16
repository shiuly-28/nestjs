import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';

@Injectable()
export class TasksService {
    private readonly tasks:any = [
        {
            id: 1,
            title: 'Tsak 1',
            description: 'Task 1 description',
            isCompleted: false
        },
        {
            id: 2, 
            title: 'Task 2',
            description: 'Description for task 2',
            isCompleted: true
        },
        {
            id: 3, 
            title: 'Task 3',
            description: 'Description for task 3',
            isCompeled: false
        },
    ]
    findAll(isCompleted?:string, title?:string){
        const tasks = this.tasks

        if(isCompleted === 'true'){
            return tasks.filter((task: any) => task.isCompleted === true)
        }
        if(isCompleted === 'false'){
            return tasks.filter((task:any) => task.isCompleted === false)
        }
        if(title){
            return tasks.filter((task:any) => task.title.includes(title))
        }
        return this.tasks
    }

    create (createTaskDto: CreateTaskDto){
        const newTask = {
            id: this.tasks.length + 1,
            createdAt: new Date(),
            ...createTaskDto
        }
        this.tasks.push(newTask)
        return newTask
    }
}
