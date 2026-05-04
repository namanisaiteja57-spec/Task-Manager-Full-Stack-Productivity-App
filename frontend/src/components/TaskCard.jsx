export default function TaskCard({ task, onEdit, onDelete }) {
  const priorityColors = {
    high:   'bg-red-100 text-red-700',
    medium: 'bg-yellow-100 text-yellow-700',
    low:    'bg-green-100 text-green-700',
  };
  const statusColors = {
    todo:        'bg-gray-100 text-gray-600',
    in_progress: 'bg-blue-100 text-blue-700',
    done:        'bg-green-100 text-green-700',
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <h3 className={`font-medium ${task.status === 'done' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
            {task.title}
          </h3>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[task.status]}`}>
            {task.status.replace('_', ' ')}
          </span>
          {task.category_name && (
            <span
              className="text-xs px-2 py-0.5 rounded-full text-white"
              style={{ backgroundColor: task.category_color || '#6366f1' }}
            >
              {task.category_name}
            </span>
          )}
        </div>
        {task.description && (
          <p className="text-sm text-gray-500">{task.description}</p>
        )}
        {task.due_date && (
          <p className="text-xs text-gray-400 mt-1">Due: {task.due_date}</p>
        )}
      </div>

      <div className="flex gap-3 ml-4 shrink-0">
        <button onClick={onEdit}   className="text-sm text-indigo-600 hover:underline">Edit</button>
        <button onClick={onDelete} className="text-sm text-red-500 hover:underline">Delete</button>
      </div>
    </div>
  );
}
