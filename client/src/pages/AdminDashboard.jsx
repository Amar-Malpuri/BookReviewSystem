import React, { useEffect, useState } from 'react';
import { Card, Table, Spinner, Alert, Badge, Button } from 'react-bootstrap';
import { getAllUsers, updateUserStatus } from '../services/userService.js';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [error, setError] = useState('');

  const loadUsers = async () => {
    try {
      const data = await getAllUsers();
      setUsers(data || []);
    } catch (err) {
      setError(err.message || 'Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleUserStatus = async (u) => {
    setSavingId(u.id);
    try {
      const newActive = !(u.status === 'ACTIVE');
      await updateUserStatus(u.id, newActive);
      await loadUsers();
    } catch (err) {
      setError(err.message || 'Failed to update user status.');
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h3 className="mb-3">Admin Dashboard</h3>
        <p className="text-muted">
          Manage users. You can extend this dashboard to manage hotels (approve/reject) as needed.
        </p>

        {users.length === 0 ? (
          <Alert variant="info">No users found.</Alert>
        ) : (
          <Table bordered hover size="sm">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Toggle</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, index) => (
                <tr key={u.id}>
                  <td>{index + 1}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <Badge bg={u.status === 'ACTIVE' ? 'success' : 'secondary'}>
                      {u.status}
                    </Badge>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant={u.status === 'ACTIVE' ? 'outline-danger' : 'outline-success'}
                      onClick={() => toggleUserStatus(u)}
                      disabled={savingId === u.id}
                    >
                      {savingId === u.id
                        ? 'Saving...'
                        : u.status === 'ACTIVE'
                        ? 'Deactivate'
                        : 'Activate'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );
};

export default AdminDashboard;