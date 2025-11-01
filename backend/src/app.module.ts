import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { TasksModule } from './tasks/tasks.module'; // ✅ Make sure this path is correct
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT ?? '3306', 10), // ✅ safely parse port
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || undefined, // ✅ allow undefined instead of null
      database: process.env.DB_NAME || 'todo_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    TasksModule,
    UsersModule, // ✅ make sure this module exists
  ],
})
export class AppModule {}

