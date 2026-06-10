'use client';

import { Draggable } from '@hello-pangea/dnd';

interface TaskProps {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  index: number;
}

export const TaskCard = ({ id, title, priority, index }: TaskProps) => {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided) => (
        <div
          className="task-card"
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          {/* PRIORIDAD */}
          <div className={`priority-tag ${priority}`}>
            {priority.toUpperCase()}
          </div>

          <p>{title}</p>

          <div className="task-footer">
            <div className="user-avatar">F</div>
          </div>
        </div>
      )}
    </Draggable>
  );
};
