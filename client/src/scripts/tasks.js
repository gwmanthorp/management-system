const getTasks = async (username) => {
  //get tasks associated with that username
};

const addNewTask = async (
  managerUsername,
  assignedTo,
  projectId,
  { title, desc, due, estHours }
) => {
  //add the new task to the database
};

const completeTask = async (username, taskId) => {
  //mark task as completed in database
};
