export class CreateTaskDto {
  title: string;
  description?: string;
  dueDate?: Date;
  is_completed?: boolean;
}
