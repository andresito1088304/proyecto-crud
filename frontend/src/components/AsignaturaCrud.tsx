import React, { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { 
  Container, 
  Row, 
  Col, 
  Card, 
  Form, 
  Button, 
  Table, 
  Alert, 
  Modal,
  Badge
} from 'react-bootstrap';
import { api, Asignatura } from '../services/api';
import './AsignaturaCrud.css';

const AsignaturaCrud: React.FC = () => {
  const [asignaturas, setAsignaturas] = useState<Asignatura[]>([]);
  const [currentAsignatura, setCurrentAsignatura] = useState<Asignatura>({ 
    nombre: '', 
    año: new Date().getFullYear(), 
    profesor: '' 
  });
  const [editing, setEditing] = useState<boolean>(false);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [alert, setAlert] = useState<{ type: string; message: string } | null>(null);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    loadAsignaturas();

    newSocket.on('asignaturaCreada', (asignatura: Asignatura) => {
      setAsignaturas(prev => [asignatura, ...prev]);
      showAlert('success', 'Asignatura creada exitosamente');
    });

    newSocket.on('asignaturaActualizada', (asignatura: Asignatura) => {
      setAsignaturas(prev => 
        prev.map(a => a.id === asignatura.id ? asignatura : a)
      );
      showAlert('success', 'Asignatura actualizada exitosamente');
    });

    newSocket.on('asignaturaEliminada', (id: number) => {
      setAsignaturas(prev => prev.filter(a => a.id !== id));
      showAlert('warning', 'Asignatura eliminada exitosamente');
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const loadAsignaturas = async () => {
    try {
      const data = await api.getAsignaturas();
      setAsignaturas(data);
    } catch (error) {
      showAlert('danger', 'Error cargando asignaturas');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing && currentAsignatura.id) {
        await api.updateAsignatura(currentAsignatura.id, currentAsignatura);
      } else {
        await api.createAsignatura(currentAsignatura);
      }
      resetForm();
      setShowModal(false);
    } catch (error) {
      showAlert('danger', 'Error guardando asignatura');
    }
  };

  const handleEdit = (asignatura: Asignatura) => {
    setCurrentAsignatura(asignatura);
    setEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta asignatura?')) {
      try {
        await api.deleteAsignatura(id);
      } catch (error) {
        showAlert('danger', 'Error eliminando asignatura');
      }
    }
  };

  const resetForm = () => {
    setCurrentAsignatura({ nombre: '', año: new Date().getFullYear(), profesor: '' });
    setEditing(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentAsignatura(prev => ({
      ...prev,
      [name]: name === 'año' ? parseInt(value) || 0 : value
    }));
  };

  const showAlert = (type: string, message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 3000);
  };

  const handleNewAsignatura = () => {
    resetForm();
    setShowModal(true);
  };

  const getYearBadge = (year: number) => {
    const currentYear = new Date().getFullYear();
    if (year === currentYear) return 'primary';
    if (year > currentYear) return 'success';
    return 'secondary';
  };

  return (
    <Container fluid className="py-4">
      {alert && (
        <Alert variant={alert.type} className="position-fixed top-0 end-0 m-3" style={{ zIndex: 1050 }}>
          {alert.message}
        </Alert>
      )}

      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="h2 text-primary">📚 Gestión de Asignaturas</h1>
              <p className="text-muted">Administra las asignaturas del sistema en tiempo real</p>
            </div>
            <Button 
              variant="primary" 
              onClick={handleNewAsignatura}
              className="d-flex align-items-center"
            >
              <i className="bi bi-plus-circle me-2"></i>
              Nueva Asignatura
            </Button>
          </div>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="shadow-sm">
            <Card.Header className="bg-white">
              <h5 className="card-title mb-0">Lista de Asignaturas</h5>
            </Card.Header>
            <Card.Body>
              {asignaturas.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-book text-muted" style={{ fontSize: '3rem' }}></i>
                  <p className="text-muted mt-3">No hay asignaturas registradas</p>
                  <Button variant="outline-primary" onClick={handleNewAsignatura}>
                    Crear primera asignatura
                  </Button>
                </div>
              ) : (
                <div className="table-responsive">
                  <Table hover className="align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Nombre</th>
                        <th>Año</th>
                        <th>Profesor</th>
                        <th>Estado</th>
                        <th className="text-end">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {asignaturas.map(asignatura => (
                        <tr key={asignatura.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="bg-primary rounded-circle p-2 me-3">
                                <i className="bi bi-book text-white"></i>
                              </div>
                              <div>
                                <strong>{asignatura.nombre}</strong>
                                <br />
                                <small className="text-muted">
                                  Creado: {new Date(asignatura.created_at!).toLocaleDateString()}
                                </small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <Badge bg={getYearBadge(asignatura.año)}>
                              {asignatura.año}
                            </Badge>
                          </td>
                          <td>
                            <span className="fw-medium">👨‍🏫 {asignatura.profesor}</span>
                          </td>
                          <td>
                            <Badge bg="success" className="rounded-pill">
                              <i className="bi bi-check-circle me-1"></i>
                              Activa
                            </Badge>
                          </td>
                          <td className="text-end">
                            <div className="btn-group" role="group">
                              <Button
                                variant="outline-primary"
                                size="sm"
                                onClick={() => handleEdit(asignatura)}
                                className="me-2"
                              >
                                <i className="bi bi-pencil"></i> Editar
                              </Button>
                              <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => handleDelete(asignatura.id!)}
                              >
                                <i className="bi bi-trash"></i> Eliminar
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Modal para crear/editar */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {editing ? '✏️ Editar Asignatura' : '➕ Nueva Asignatura'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Nombre de la asignatura</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={currentAsignatura.nombre}
                onChange={handleInputChange}
                placeholder="Ej: Matemáticas, Historia..."
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Año académico</Form.Label>
              <Form.Control
                type="number"
                name="año"
                value={currentAsignatura.año}
                onChange={handleInputChange}
                min="2000"
                max="2100"
                required
              />
              <Form.Text className="text-muted">
                Año en que se imparte la asignatura
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Profesor</Form.Label>
              <Form.Control
                type="text"
                name="profesor"
                value={currentAsignatura.profesor}
                onChange={handleInputChange}
                placeholder="Nombre del profesor"
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancelar
            </Button>
            <Button variant="primary" type="submit">
              {editing ? 'Actualizar' : 'Crear'} Asignatura
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default AsignaturaCrud;