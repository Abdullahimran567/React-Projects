import React from "react";

const TaskContext = React.createContext({
  Total: [],
  SetTotal: () => {},
});

export default TaskContext;
