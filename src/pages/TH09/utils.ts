export const getTasks = () => {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
  };
  
  export const saveTasks = (data:any[]) => {
    localStorage.setItem("tasks", JSON.stringify(data));
  };