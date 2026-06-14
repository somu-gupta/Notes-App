import React from "react";
import { useState } from "react";


const App = () => {


  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);


  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Form submitted and the title is: ", title);
    console.log("Form submitted and the description is: ", description);
    setTitle("");
    setDescription("");

    const copyTasks = [...tasks];
    copyTasks.push({ title, description });
    setTasks(copyTasks);
    console.log("copyTasks: ", copyTasks);

  };
  const deleteHandler = (index) => {
    const copyTasks = [...tasks];
    copyTasks.splice(index, 1);
    setTasks(copyTasks);
  }


  return (
    <div className="bg-black h-screen w-screen text-white flex justify-between">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-col  text-white m-4  gap-4 p-4 w-1/3 "
      >
        <h1 className="text-4xl font-bold mb-4">Notes App</h1>
        <input
          type="text"
          placeholder="Enter Notes Title"
          className=" border-2 border-white-500 outline-none bg-black text-white placeholder:text-gray-500 px-5 py-2"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            // console.log(e.target.value);
          }}
           
        />  
        <textarea
          placeholder="Enter Notes Description"
          className="border-2 border-white-500 outline-none resize-none bg-black text-white placeholder:text-gray-500 px-5 py-2 h-40"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            // console.log(e.target.value);
          }}
        />
        <button
          type="submit"
          className="border-2 border-white bg-white text-black hover:bg-black hover:text-white transition-colors duration-300 px-5 py-2 rounded"
        >
          Add Note
        </button>
      </form>
      <div className="flex flex-col  text-black border-white border-l-2 m-4 p-4 w-2/3 ">
        <h2 className="text-2xl text-white font-bold border-b-2 border-black mb-4">
          Your Notes
        </h2>
        <div className="grid grid-cols-4 overflow-auto gap-4">
        
        {tasks.map((task, index) => {
          return (
            <div key={index} className="border bg-cover backdrop-blur-md bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXHw6l-IqSeUUaU7Mu7tRBc4bKaGeGGy3xGg&s')] rounded-xl p-2 h-50 w-50 ">
              <h3 className="text-xl font-bold border-b-2 border-black mb-2">
                {task.title}
              </h3>
              <p>{task.description}</p>
              <button 
              className='bg-red-500 px-4  absolute bottom-0 left-1/2 mb-3 -translate-x-1/2 text-white py-0.5 rounded  text-bold text-md hover:bg-red-600 transition-colors duration-300'
              onClick={() => deleteHandler(index)}
              > 
                Delete
              </button>
            </div>
          );
        })}
        </div>
      </div>
    </div>  
        
   
  );  
};  

export default App;
