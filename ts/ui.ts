import type { Task, TaskStatus } from './types.js';

const TASK_STATUSES: TaskStatus[] = ['todo', 'in-progress', 'done'];

const COLUMN_LIST_IDS: Record<TaskStatus, string> = {
  todo: 'todo-tasks',
  'in-progress': 'in-progress-tasks',
  done: 'done-tasks',
};

const COLUMN_HEADING_IDS: Record<TaskStatus, string> = {
  todo: 'todo-heading',
  'in-progress': 'in-progress-heading',
  done: 'done-heading',
};

const COLUMN_TITLES: Record<TaskStatus, string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

const STATUS_MESSAGE_ID = 'status-message';

function getColumnListElement(status: TaskStatus): HTMLElement | null {
  return document.getElementById(COLUMN_LIST_IDS[status]);
}

function getColumnHeadingElement(status: TaskStatus): HTMLElement | null {
  return document.getElementById(COLUMN_HEADING_IDS[status]);
}

function createTaskCard(task: Task): HTMLElement {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.draggable = true;
  card.dataset.id = task.id;

  const titleEl = document.createElement('p');
  titleEl.textContent = task.title;

  const footerEl = document.createElement('div');
  footerEl.className = 'card-footer';

  const badgeEl = document.createElement('span');
  badgeEl.className = `badge ${task.priority}`;
  badgeEl.textContent = task.priority;

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'delete-btn';
  deleteBtn.dataset.action = 'delete';
  deleteBtn.setAttribute('aria-label', 'Delete task');
  deleteBtn.textContent = '✕';

  footerEl.append(badgeEl, deleteBtn);
  card.append(titleEl, footerEl);

  return card;
}

export function renderBoard(tasks: Task[]): void {
  TASK_STATUSES.forEach((status) => {
    const listEl = getColumnListElement(status);
    const headingEl = getColumnHeadingElement(status);

    if (!listEl) return;

    const columnTasks = tasks.filter((task) => task.status === status);

    if (headingEl) {
      headingEl.textContent = `${COLUMN_TITLES[status]} (${columnTasks.length})`;
    }

    listEl.replaceChildren();

    columnTasks.forEach((task) => {
      listEl.appendChild(createTaskCard(task));
    });
  });
}

export function setStatusMessage(
  message: string,
  kind: 'idle' | 'loading' | 'error' = 'idle'
): void {
  const statusEl = document.getElementById(STATUS_MESSAGE_ID);
  if (!statusEl) return;

  statusEl.textContent = message;
  statusEl.classList.remove('loading', 'error');

  if (kind === 'loading' || kind === 'error') {
    statusEl.classList.add(kind);
  }
}

