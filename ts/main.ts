import { TaskApi } from "./api.js";
import {renderBoard, setStatusMessage} from "./ui.js";
import type { BoardState, Task, Priority } from './types.js';

const form = document.getElementById('task-form') as HTMLFormElement | null;
const titleInput = document.getElementById('task-title-input') as HTMLInputElement | null;
const prioritySelect = document.getElementById('task-priority-select') as HTMLSelectElement | null;


form?.addEventListener('submit',async(event)=>{
    event.preventDefault();
    if(!titleInput||!prioritySelect)return;

    const title = titleInput.value.trim();
    if (!title) return;

    const task: Task = {
        id: crypto.randomUUID(),
        title,
        status: 'todo',
        priority: prioritySelect.value as Priority,
        createdAt: Date.now(),
    };

    state.tasks.push(task);
    renderBoard(state.tasks);
    titleInput.value = '';

    try{
        await TaskApi.saveTasks(state.tasks);
    }catch{
        setStatusMessage('failed to save task', 'error');
    }

})

const state: BoardState = {
    tasks: [],
    searchQuery:'',
    filterPriority:'all',
};

async function init():Promise<void> {
    setStatusMessage('Loading tasks...', 'loading');

    try{
        state.tasks = await TaskApi.fetchTask();
        renderBoard(state.tasks);
        setStatusMessage('');
    }catch(error){
    setStatusMessage('Failed to load tasks. Refresh to retry.', 'error');
    }
}


init();