import * as z from "zod";
import { useEffect, useState } from "react";
import { createRoot } from 'react-dom/client';
import useLocalStorage from "./useLocalStorage";

const taskSchema = z.object({
    name: z.string()
})

function Todo(){
    const [ tasks, setTasks ] = useLocalStorage("tasks", []);
    const [ text, setText ] = useState("");
    const [ error, setError ] = useState('');

    function handleChange (e){
        setText(e.target.value);
    }

    function handleSubmit (e){
        e.preventDefault()

        const result = taskSchema.safeParse({ name: text });

        if( !result.success ){
            setError( result.error.message );
            return;
        }

        const newTask = {
            id: Date.now(),
            text,
            completed: false
        };
        setTasks([...tasks, newTask])
        setText('')
    }

    function isDone (id){
        const updatedTask = tasks.map((task) =>
            task.id === id
            ? {...task, completed : !task.completed}
            :task
        )
        setTasks(updatedTask)
    }

    return(
        <div>
            <h2>Todo list</h2><br></br>
            <form onSubmit={handleSubmit} >
                <label > Enter Task:
                    <input type="text" value={text} onChange={handleChange} ></input>
                </label>
                <button type="submit" >Add</button>
            </form>
            
            {error}

            { tasks.map((task) =>
                <div key={task.id}
                style={{display: "flex"}}>
                    <input type="checkbox" checked={task.completed} onChange={ () => isDone(task.id) }></input>
                    <h5> <span style={{textDecoration: task.completed ? "line-through" : "none" }}> {task.text} </span></h5>
                </div> 
            ) }
                
        </div>
    )
}

export default Todo
