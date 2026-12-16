import type { Task } from './types.js';
import { StorageService } from './storage.js';

const STORAGE_KEY = 'kanban_board_tasks_v1'

function delay (ms:number):Promise<void>{
    return new Promise((resolve)=>{
        setTimeout(resolve,ms)
    })
}

function simulateRandomError(failureRate = 0.1): void {
  if (Math.random() < failureRate) {
    throw new Error('Simulated server error while syncing tasks.');
  }
}

export const TaskApi ={
    async fetchTask(): Promise<Task[]>{
        await delay(250);
        simulateRandomError(0.1);
        return StorageService.load<Task[]>(STORAGE_KEY,[])
    },
    async saveTasks(tasks: Task[]):Promise<void>{
        await delay(200)
        simulateRandomError(0.1)
        StorageService.save<Task[]>(STORAGE_KEY,tasks)
    },
};