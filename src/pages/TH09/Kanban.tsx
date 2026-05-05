import { Row, Col, Card } from "antd";
import { useState, useEffect } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "react-beautiful-dnd";

type Task = {
  id: number;
  title: string;
  status: string;
};

const defaultTasks: Task[] = [
  { id: 1, title: "Task 1", status: "todo" },
  { id: 2, title: "Task 2", status: "doing" },
  { id: 3, title: "Task 3", status: "done" },
];

export default () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("tasks");
    if (data) setTasks(JSON.parse(data));
    else setTasks(defaultTasks);
  }, []);

  const saveTasks = (data: Task[]) => {
    localStorage.setItem("tasks", JSON.stringify(data));
  };

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const updated = tasks.map((t) => {
      if (t.id.toString() === result.draggableId) {
        return { ...t, status: result.destination.droppableId };
      }
      return t;
    });

    setTasks(updated);
    saveTasks(updated);
  };

  const getTasks = (status: string) =>
    tasks.filter((t) => t.status === status);

  const renderCol = (key: string, title: string) => (
    <Col span={8}>
      <Card title={title}>
        <Droppable droppableId={key}>
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>
              {getTasks(key).map((item, index) => (
                <Draggable
                  key={item.id}
                  draggableId={item.id.toString()}
                  index={index}
                >
                  {(prov) => (
                    <Card
                      ref={prov.innerRef}
                      {...prov.draggableProps}
                      {...prov.dragHandleProps}
                      style={{ marginBottom: 10 }}
                    >
                      {item.title}
                    </Card>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </Card>
    </Col>
  );

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Row gutter={16}>
        {renderCol("todo", "Cần làm")}
        {renderCol("doing", "Đang làm")}
        {renderCol("done", "Hoàn thành")}
      </Row>
    </DragDropContext>
  );
};