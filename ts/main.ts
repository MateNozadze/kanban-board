import { TaskApi } from "./api.js";
import {renderBoard, setStatusMessage} from "./ui.js";
import type { BoardState } from './types.js';

const state: BoardState = {
    tasks: [],
    searchQuery:'',
    filterPriority:'all',
};

async function init():Promise<void> {
    setStatusMessage('Loading tasks...', 'loading');

    try{
        state.tasks = await TaskApi.fetchTask();
        setStatusMessage('');
    }catch(error){
    setStatusMessage('Failed to load tasks. Refresh to retry.', 'error');
    }
}

init();