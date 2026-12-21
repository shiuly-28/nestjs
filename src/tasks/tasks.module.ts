import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { TasksController } from './tasks.controller.js';
import { RequestLoggerMiddleware } from '../common/request-logger.middleware.js';

@Module({
  providers: [TasksService],
  controllers: [TasksController]
})
export class TasksModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes(TasksController)
  }
}
