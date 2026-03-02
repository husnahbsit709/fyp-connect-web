import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Stack,
  Divider,
  TextField,
  Chip,
  IconButton
} from '@mui/material';
import {
  NotificationsNone,
  PowerSettingsNew,
  PersonAdd,
  Delete,
  Visibility,
  Report
} from '@mui/icons-material';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]); // students/startups
  const [projects, setProjects] = useState([]); // pending moderation
  const [logs] = useState([]); // audit trail
  const [aiMetrics] = useState({ accuracy: 0, requests: 0 });

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('users') || 'null');
    const storedProjects = JSON.parse(localStorage.getItem('projects') || 'null');
    const storedApps = JSON.parse(localStorage.getItem('applications') || 'null');
    if (storedUsers) setUsers(storedUsers);
    if (storedProjects) setProjects(storedProjects);
    // logs and aiMetrics remain as placeholders for now
  }, []);

  const suspendUser = (id) => {
    const updated = users.map(u => (u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u));
    setUsers(updated);
    localStorage.setItem('users', JSON.stringify(updated));
  };

  const approveProject = (id) => {
    const remaining = projects.filter(p => p.id !== id);
    setProjects(remaining);
    localStorage.setItem('projects', JSON.stringify(remaining));
  };

  const rejectProject = (id) => {
    const remaining = projects.filter(p => p.id !== id);
    setProjects(remaining);
    localStorage.setItem('projects', JSON.stringify(remaining));
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: '#f5f7f9', minHeight: '100vh' }}>
      <Paper square elevation={0} sx={{ px: 4, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #edf2f7' }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box sx={{ width: 40, height: 40, bgcolor: '#2563eb', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)' }}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 900 }}>F</Typography>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b', letterSpacing: '-0.5px' }}>FYP Connect (Admin)</Typography>
        </Stack>
        <Stack direction="row" spacing={2}>
          <IconButton sx={{ border: '1px solid #e2e8f0' }}><NotificationsNone /></IconButton>
          <IconButton color="error" sx={{ border: '1px solid #fee2e2' }}><PowerSettingsNew fontSize="small" /></IconButton>
        </Stack>
      </Paper>

      <Container maxWidth="lg" sx={{ mt: 6 }}>
        <Grid container spacing={4}>
          {/* User management */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #e2e8f0' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>User Management</Typography>
              {users.length ? (
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Role</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {users.map(u => (
                        <TableRow key={u.id}>
                          <TableCell>{u.name}</TableCell>
                          <TableCell>{u.role}</TableCell>
                          <TableCell>{u.status}</TableCell>
                          <TableCell>
                            <Button size="small" startIcon={<Visibility />}>View</Button>
                            <Button size="small" color="error" startIcon={<Delete />} onClick={() => suspendUser(u.id)}>
                              {u.status === 'active' ? 'Suspend' : 'Activate'}
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography variant="body2" color="text.secondary">No users available.</Typography>
              )}
            </Card>
          </Grid>

          {/* Project moderation */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #e2e8f0' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Project Moderation</Typography>
              {projects.length ? (
                projects.map(p => (
                  <Paper key={p.id} sx={{ p: 2, mb: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{p.title}</Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                      <Button size="small" variant="contained">Approve</Button>
                      <Button size="small" color="error">Reject</Button>
                    </Stack>
                  </Paper>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">No pending projects.</Typography>
              )}
            </Card>
          </Grid>

          {/* Analytics & AI monitoring */}
          <Grid item xs={12} md={4}>
            <Card elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #e2e8f0' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>AI Engine Metrics</Typography>
              <Typography variant="body2">Accuracy: {aiMetrics.accuracy}%</Typography>
              <Typography variant="body2">Requests: {aiMetrics.requests}</Typography>
            </Card>
          </Grid>

          {/* Logs */}
          <Grid item xs={12} md={8}>
            <Card elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #e2e8f0' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>System Logs</Typography>
              {logs.length ? (
                <Stack spacing={1}>
                  {logs.map((l,i) => <Typography key={i} variant="body2">{l}</Typography>)}
                </Stack>
              ) : (
                <Typography variant="body2" color="text.secondary">No logs to display.</Typography>
              )}
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AdminDashboard;