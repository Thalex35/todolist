import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus } from "lucide-react";
import { Trash } from "lucide-react";
import { CheckCircle } from "lucide-react";
import "./App.css";

function App() {
  const iconSize = 16;
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    isComplete: false,
  });

  const [taskList, setTaskList] = useState([]);

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function add(task) {
    const newTask = { ...task, id: uuidv4() };
    setTaskList((previous) => [...previous, newTask]);
    setFormData({ title: "", desc: "" });
  }

  function deleteTask(id) {
    const newList = taskList.filter((t) => t.id !== id);
    setTaskList(newList);
  }

  function complete(id) {
    const complt = taskList.map((task) =>
      task.id === id ? { ...task, isComplete: true } : task,
    );
    // document.getElementById("ul"){

    // }
    setTaskList(complt);
    console.log(complt);
    // TODO
    // Hints: nou itilize fonksyon filter nou ka itilize fonksyon findIndex, Nou ka itilize fonksyon find
  }

  return (
    <>
      <nav>
        <p className="logo">DOIT</p>
        <h1>Your To do list</h1>
      </nav>
      <div className="page">
        <form>
          <input
            type="text"
            name="title"
            placeholder="Enter task"
            onChange={handleChange}
            value={formData.title}
          />
          <input
            type="text"
            name="desc"
            placeholder="Enter task description"
            onChange={handleChange}
            value={formData.desc}
          />
          <button className="add" type="button" onClick={() => add(formData)}>
            <Plus color="green" size={iconSize} /> Ajouter
          </button>
        </form>
        <div className="lists">
          <div className="todo card">
            <h2>To do</h2>
            <ul className="list">
              {taskList.map((task, index) => (
                <li key={index}>
                  <p className="task">{task.title}</p>
                  <p>{task.desc}</p>
                  <div className="btns">
                    <div>
                      <button
                        className="btn"
                        onClick={() => deleteTask(task.id)}
                      >
                        <Trash color="red" size={iconSize} />
                        Delete
                      </button>
                    </div>
                    <div>
                      <button className="btn" onClick={() => complete(task.id)}>
                        <CheckCircle color="green" size={iconSize} />
                        Complete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="completed card">
            <h2>Completed</h2>
            <ul className="ul_compl">
              {taskList
                .filter((task) => task.isComplete)
                .map((task) => (
                  <li key={task.id}>
                    <p>
                      {task.title} <span className="mot">is completed !</span>
                    </p>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
