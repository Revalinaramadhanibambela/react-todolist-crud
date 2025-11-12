import React from 'react';
import { Card, Button, Badge, Row, Col } from 'react-bootstrap';

const TaskList = ({ tasks, deleteTask, showEditForm }) => {
  const getPriorityVariant = (priority) => {
    switch (priority) {
      case 'High': return 'danger';
      case 'Medium': return 'warning';
      case 'Low': return 'success';
      default: return 'secondary';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'High': return '🔥';
      case 'Medium': return '⚡';
      case 'Low': return '💤';
      default: return '📌';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'To Do': return '📋';
      case 'In Progress': return '🔄';
      case 'Done': return '✅';
      default: return '📌';
    }
  };

  return (
    <Row>
      {tasks.map((task) => (
        <Col md={6} lg={4} key={task.id} className="mb-3">
          <Card className="h-100 shadow-sm border-0" style={{ fontFamily: 'Palatino Linotype, serif' }}>
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-2">
                <Badge 
                  bg={getPriorityVariant(task.priority)}
                  className="mb-2"
                >
                  {getPriorityIcon(task.priority)} {task.priority}
                </Badge>
                <Badge bg="light" text="dark">
                  {getStatusIcon(task.status)} {task.status}
                </Badge>
              </div>
              
              <Card.Title className="h6" style={{ minHeight: '40px' }}>
                📄 {task.name}
              </Card.Title>

              <div className="mt-3 d-flex gap-2">
                <Button
                  variant="outline-primary"
                  size="sm"
                  className="flex-fw"
                  onClick={() => showEditForm(task)}
                >
                  ✏️ Edit
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="flex-fw"
                  onClick={() => deleteTask(task.id)}
                >
                  🗑️ Delete
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default TaskList;