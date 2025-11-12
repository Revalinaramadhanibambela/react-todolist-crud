import React, { useState, useEffect } from 'react';
import { Button, Form, Modal, Card } from 'react-bootstrap';

const TaskForm = ({ show, handleClose, addTask, editTask, taskToEdit }) => {
    const [task, setTask] = useState({ name: '', priority: 'Medium', status: 'To Do' });

    useEffect(() => {
        if (taskToEdit) {
            setTask(taskToEdit);
        } else {
            setTask({ name: '', priority: 'Medium', status: 'To Do' });
        }
    }, [taskToEdit, show]);

    const handleChange = (e) => {
        setTask({ ...task, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        if (task.name.trim()) {
            taskToEdit ? editTask(task) : addTask(task);
            setTask({ name: '', priority: 'Medium', status: 'To Do' });
            handleClose();
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered style={{ fontFamily: 'Palatino Linotype, serif' }}>
            <Modal.Header closeButton className="border-0" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <Modal.Title className="text-white fw-bold">
                    {taskToEdit ? '✏️ Edit Your Task' : '✨ Add New Task'}
                </Modal.Title>
            </Modal.Header>
            
            <Modal.Body className="p-4">
                <Card className="border-0 shadow-sm">
                    <Card.Body>
                        <Form>
                            <Form.Group controlId="taskName" className="mb-4">
                                <Form.Label className="fw-bold text-primary">📝 Task Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    value={task.name}
                                    onChange={handleChange}
                                    placeholder="💡 What do you want to accomplish today?"
                                    className="py-2 border-primary"
                                    style={{ fontFamily: 'Palatino Linotype, serif' }}
                                />
                                <Form.Text className="text-muted">
                                    ✨ Be specific and clear about your task
                                </Form.Text>
                            </Form.Group>

                            <Form.Group controlId="taskPriority" className="mb-4">
                                <Form.Label className="fw-bold text-warning">⚡ Priority Level</Form.Label>
                                <Form.Select 
                                    name="priority" 
                                    value={task.priority} 
                                    onChange={handleChange}
                                    className="border-warning"
                                    style={{ fontFamily: 'Palatino Linotype, serif' }}
                                >
                                    <option value="Low">💤 Low - Take your time</option>
                                    <option value="Medium">⚡ Medium - Important but not urgent</option>
                                    <option value="High">🔥 High - Do this ASAP!</option>
                                </Form.Select>
                            </Form.Group>

                            <Form.Group controlId="taskStatus" className="mb-4">
                                <Form.Label className="fw-bold text-info">🔄 Current Status</Form.Label>
                                <Form.Select 
                                    name="status" 
                                    value={task.status} 
                                    onChange={handleChange}
                                    className="border-info"
                                    style={{ fontFamily: 'Palatino Linotype, serif' }}
                                >
                                    <option value="To Do">📋 To Do - Ready to start</option>
                                    <option value="In Progress">🔄 In Progress - Working on it</option>
                                    <option value="Done">✅ Done - Completed!</option>
                                </Form.Select>
                            </Form.Group>
                        </Form>
                    </Card.Body>
                </Card>
            </Modal.Body>
            
            <Modal.Footer className="border-0">
                <Button 
                    variant="outline-secondary" 
                    onClick={handleClose}
                    className="px-4"
                >
                    ❌ Cancel
                </Button>
                <Button 
                    variant="primary" 
                    onClick={handleSubmit}
                    className="px-4 fw-bold"
                    style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', border: 'none' }}
                >
                    {taskToEdit ? '💾 Update Task' : '🚀 Add Task'}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default TaskForm;