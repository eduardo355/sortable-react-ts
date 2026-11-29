import { useState } from 'react';
import { Sortable, SortableItem } from '../src';

interface Task {
   id: string;
   title: string;
   description: string;
}

const initialTasks: Task[] = [
   {
      id: 'task-1',
      title: 'Diseñar la interfaz',
      description: 'Definir jerarquía visual y estados de interacción.',
   },
   {
      id: 'task-2',
      title: 'Implementar componentes',
      description: 'Construir Sortable y SortableItem siguiendo las reglas de React.',
   },
   {
      id: 'task-3',
      title: 'Escribir pruebas',
      description: 'Verificar reordenamiento, inmutabilidad y casos límite.',
   },
];

export function BasicExample() {
   const [tasks, setTasks] = useState<Task[]>(initialTasks);

   return (
      <Sortable
         items={tasks}
         onChange={setTasks}
         className="card-list"
         aria-label="Lista de tareas reordenable"
      >
         {tasks.map((task, index) => (
            <SortableItem
               key={task.id}
               index={index}
               className="sortable-card"
            >
               <article>
                  <h2>{task.title}</h2>
                  <p>{task.description}</p>
               </article>
            </SortableItem>
         ))}
      </Sortable>
   );
}
