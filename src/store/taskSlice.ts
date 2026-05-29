import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Task {
  id: string;
  content: string;
  column: string; // 'todo' | 'progress' | 'done'
  priority: 'low' | 'medium' | 'high';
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
    addTask: (state, action: PayloadAction<Omit<Task, 'id'>>) => {
      const newTask = { ...action.payload, id: Date.now().toString() };
      state.tasks.push(newTask);
    },
    moveTask: (state, action: PayloadAction<{ id: string; newColumn: string }>) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) {
        task.column = action.payload.newColumn;
      }
    },
  },
});

export const { addTask, moveTask } = taskSlice.actions;
export default taskSlice.reducer;