import React from "react";
import { getTask } from "../../_lib/tasks";
import TaskCard from "@/components/TaskCard";
import AddTask from "@/components/AddTask";
import { createTask } from "@/_lib/Action";


const Tasks = async () => {

  const data = await getTask();
  const tasks = data.tasks;

  return (
   <div className="">
    <AddTask createTask={createTask}/>
     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4  ">
      
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
   </div>
  );
};

export default Tasks;
