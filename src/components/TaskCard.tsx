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
          {...provided.dragHandleProps} // Esto hace que toda la tarjeta sea el "agarre"
        >
          <div className={`priority-tag ${priority}`}>
            {priority}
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