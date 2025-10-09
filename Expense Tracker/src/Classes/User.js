class User {
  static getNextId() {
    const storedId = localStorage.getItem("userNextId");
    return storedId ? parseInt(storedId, 10) : 1;
  }

  static setNextId(id) {
    localStorage.setItem("userNextId", id);
  }

  constructor(name, password) {
    this.id = User.getNextId();
    User.setNextId(this.id + 1);
    this.name = name;
    this.password = password;
    this.income = 0;
    this.expenses = [];
  }
}

export default User;
