'use client';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { useDispatch } from 'react-redux';
import { moveTask } from '@/src/store/taskSlice';
import { Column } from '@/src/components/Column';

export default function Home() {
  const dispatch = useDispatch();

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    // Si lo soltaron fuera de una columna o en el mismo lugar, no hacemos nada
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    // Le decimos a Redux que mueva la tarea a la nueva columna
    dispatch(moveTask({
      id: draggableId,
      newColumn: destination.droppableId
    }));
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