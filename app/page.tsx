'use client';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { useDispatch } from 'react-redux';
import { moveTask, ColumnType } from '@/src/store/taskSlice';
import { Column } from '@/src/components/Column';

export default function Home() {
  const dispatch = useDispatch();

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    const samePosition =
      destination.droppableId === source.droppableId &&
      destination.index === source.index;

    if (samePosition) return;

    const validColumns = ['todo', 'progress', 'done'];
    if (!validColumns.includes(destination.droppableId)) return;

    dispatch(
      moveTask({
        id: draggableId,
        newColumn: destination.droppableId as ColumnType
      })
    );
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="board-wrapper">
        <Column title="Por hacer" id="todo" />
        <Column title="En progreso" id="progress" />
        <Column title="Completado" id="done" />
      </div>
    </DragDropContext>
  );
}
