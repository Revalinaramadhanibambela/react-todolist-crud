import React, { useState } from 'react';
import { Container, Button, Card } from 'react-bootstrap';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const handleShowForm = () => setShowForm(true);
  const handleCloseForm = () => {
    setShowForm(false);
    setTaskToEdit(null);
  };

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now() }]);
  };

  const editTask = (updatedTask) => {
    setTasks(tasks.map(task => (task.id === updatedTask.id ? updatedTask : task)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const showEditForm = (task) => {
    setTaskToEdit(task);
    handleShowForm();
  };

  return (
    <Container className="my-5" style={{ fontFamily: 'Palatino Linotype, serif' }}>
      <Card className="shadow-lg border-0" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Card.Body className="p-5 text-white">
          <div className="text-center mb-4">
            <h1 className="display-4 fw-bold mb-3">📝 Task List</h1>
            <p className="lead">Manage your tasks efficiently and beautifully</p>
          </div>
          
          <div className="text-center">
            <Button 
              variant="light" 
              onClick={handleShowForm}
              className="fw-bold px-4 py-2"
              style={{ fontSize: '1.1rem' }}
            >
              ✨ + Add New Task
            </Button>
          </div>
        </Card.Body>
      </Card>

      <div className="mt-4">
        <TaskList 
          tasks={tasks} 
          deleteTask={deleteTask} 
          showEditForm={showEditForm} 
        />
      </div>
      
      <TaskForm
        show={showForm}
        handleClose={handleCloseForm}
        addTask={addTask}
        editTask={editTask}
        taskToEdit={taskToEdit}
      />
    </Container>
  );
}

export default App;