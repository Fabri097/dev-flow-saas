'use client';
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/store/store';
import { addTask } from '@/src/store/taskSlice';
import { Droppable } from '@hello-pangea/dnd'; // Importamos Droppable
import { Plus, X } from 'lucide-react';
import { TaskCard } from './TaskCard';

export const Column = ({ title, id }: { title: string; id: string }) => {
  const dispatch = useDispatch();
  const [isAdding, setIsAdding] = useState(false);
  const [text, setText] = useState('');

  const tasks = useSelector((state: RootState) => 
    state.tasks.tasks.filter(task => task.column === id)
  );

  const handleSave = () => {
    if (text.trim()) {
      dispatch(addTask({ content: text, column: id, priority: 'low' }));
      setText('');
      setIsAdding(false);
    }
  };

  return (
    <div className="column">
      <div className="column-header">
        <div className="title-wrapper">
          <h2>{title}</h2>
          <span className="count">{tasks.length}</span>
        </div>
        <button className="icon-btn" onClick={() => setIsAdding(true)}>
          <Plus size={18} />
        </button>
      </div>

      {/* AQUÍ CONECTAMOS EL DROPPABLE */}
      <Droppable droppableId={id}>
        {(provided) => (
          <div 
            className="task-list"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <TaskCard 
                key={task.id} 
                id={task.id} 
                title={task.content} 
                priority={task.priority} 
                index={index} // Pasamos el index de la posición
              />
            ))}
            {provided.placeholder} {/* Evita que la columna se encoja al arrastrar */}
            
            {isAdding ? (
              <div className="add-task-form">
                <textarea 
                  autoFocus
                  placeholder="¿Qué hay que hacer?"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                />
                <div className="form-actions">
                  <button onClick={handleSave} className="btn-save">Añadir</button>
                  <button onClick={() => setIsAdding(false)} className="btn-cancel"><X size={18} /></button>
                </div>
              </div>
            ) : (
              <button className="add-task-btn" onClick={() => setIsAdding(true)}>
                <Plus size={16} /> Añadir tarea
              </button>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
};