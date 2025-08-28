export class Task {
  static id = 1;
  constructor(title, description) {
    this.id = Task.id;
    this.title = title;
    this.description = description;
    Task.id++;
  }
}
