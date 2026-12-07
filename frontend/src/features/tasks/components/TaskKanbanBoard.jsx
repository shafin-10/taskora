import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { KanbanColumn } from "@/features/tasks/components/KanbanColumn";
import { TaskCardBody } from "@/features/tasks/components/KanbanTaskCard";
import { TASK_STATUS_META, TaskStatusEnum } from "@/constants/enums";

const COLUMNS = [
  {
    key: TaskStatusEnum.TODO,
    label: TASK_STATUS_META[TaskStatusEnum.TODO].label,
    color: TASK_STATUS_META[TaskStatusEnum.TODO].color,
  },
  {
    key: TaskStatusEnum.IN_PROGRESS,
    label: TASK_STATUS_META[TaskStatusEnum.IN_PROGRESS].label,
    color: TASK_STATUS_META[TaskStatusEnum.IN_PROGRESS].color,
  },
  {
    key: TaskStatusEnum.COMPLETED,
    label: TASK_STATUS_META[TaskStatusEnum.COMPLETED].label,
    color: TASK_STATUS_META[TaskStatusEnum.COMPLETED].color,
  },
];

const VALID_COLUMN_KEYS = new Set(COLUMNS.map((c) => c.key));

export function TaskKanbanBoard({
  tasks,
  projectId,
  canManage,
  onMoveTask,
  onCreateInColumn,
  onEditTask,
  onDeleteTask,
}) {
  const [activeTask, setActiveTask] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  const groupedTasks = useMemo(() => {
    const map = {
      [TaskStatusEnum.TODO]: [],
      [TaskStatusEnum.IN_PROGRESS]: [],
      [TaskStatusEnum.COMPLETED]: [],
    };

    tasks.forEach((task) => {
      const bucket = VALID_COLUMN_KEYS.has(task.status)
        ? task.status
        : TaskStatusEnum.TODO;
      map[bucket].push(task);
    });

    return map;
  }, [tasks]);

  const handleDragStart = (event) => {
    const task = event.active.data.current?.task;
    if (task) setActiveTask(task);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over || !canManage) return;

    const draggedTask = active.data.current?.task;
    if (!draggedTask) return;

    const targetStatus = VALID_COLUMN_KEYS.has(over.id)
      ? over.id
      : over.data.current?.status;

    if (!targetStatus || targetStatus === draggedTask.status) {
      return;
    }

    onMoveTask(draggedTask._id, targetStatus);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveTask(null)}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.key}
            statusKey={col.key}
            label={col.label}
            dotColor={col.color}
            tasks={groupedTasks[col.key]}
            projectId={projectId}
            canManage={canManage}
            onCreateInColumn={onCreateInColumn}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <TaskCardBody
            task={activeTask}
            projectId={projectId}
            canManage={canManage}
            isOverlay
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
