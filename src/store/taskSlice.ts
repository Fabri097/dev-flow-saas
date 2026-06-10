import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
export type ColumnType = 'todo' | 'progress' | 'done';
export type PriorityType = 'low' | 'medium' | 'high';
import type{ RootState } from './store';

interface Task {
  id: string;
  content: string;
  column: ColumnType;
  priority: PriorityType;
}

interface BoardState {
  tasks: Task[];
}

const initialState: BoardState = {
  tasks: [
    { id: '1', content: 'Aprender Redux Toolkit', column: 'todo', priority: 'high' },
    { id: '2', content: 'Terminar el layout SASS', column: 'done', priority: 'medium' },
  ],
};

export const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (
      state,
      action: PayloadAction<Omit<Task, 'id'>>
    ) => {
      const { content, column, priority } = action.payload;

      // Validación de columna
      const validColumns: ColumnType[] = ['todo', 'progress', 'done'];
      if (!validColumns.includes(column)) return;

      // Validación de prioridad
      const validPriorities: PriorityType[] = ['low', 'medium', 'high'];
      if (!validPriorities.includes(priority)) return;

      const newTask: Task = {
        id: Date.now().toString(),
        content,
        column,
        priority,
      };

      state.tasks.push(newTask);
    },

    moveTask: (
      state,
      action: PayloadAction<{ id: string; newColumn: ColumnType }>
    ) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) {
        task.column = action.payload.newColumn;
      }
    },

    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },

    editTask: (
      state,
      action: PayloadAction<{ id: string; content: string }>
    ) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) {
        task.content = action.payload.content;
      }
    },

    changePriority: (
      state,
      action: PayloadAction<{ id: string; priority: PriorityType }>
    ) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) {
        task.priority = action.payload.priority;
      }
    },
  },
  
});

export const selectTasksByColumn = createSelector(
  [
    (state: RootState) => state.tasks.tasks,
    (_: RootState, column: ColumnType) => column
  ],
  (tasks, column) => tasks.filter(task => task.column === column)
);

export const {
  addTask,
  moveTask,
  deleteTask,
  editTask,
  changePriority,
} = taskSlice.actions;

export default taskSlice.reducer;
