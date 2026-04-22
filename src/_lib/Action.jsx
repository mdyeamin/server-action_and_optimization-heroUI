export const createTask = async (formData) => {
  "use server";
  
  // console.log("Task created:", formData);

  const data = Object.fromEntries(formData.entries());
  console.log(data);
  
};
