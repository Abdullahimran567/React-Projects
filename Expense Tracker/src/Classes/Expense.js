export class Expense {
  static getNextId() {
    const storedId = localStorage.getItem("ExpenseNextId");
    return storedId ? parseInt(storedId, 10) : 1;
  }

  static setNextId(id) {
    localStorage.setItem("ExpenseNextId", id.toString());
  }

  constructor(name, amount, category , month , day) {
    this.id = Expense.getNextId();
    Expense.setNextId(this.id + 1);

    this.name = name;
    this.amount = amount;
    this.category = category;
    this.month = month;
    this.day = day;
  }
}