import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  Typography,
  Button,
  Paper,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Divider,
  IconButton,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Badge
} from '@mui/material';
import {
  NotificationsNone,
  PowerSettingsNew,
  CloudUpload,
  ChatBubbleOutline,
  AutoAwesome,
  AssignmentOutlined,
  Edit,
  Delete,
  Stars,
  AddCircleOutline
} from '@mui/icons-material';

const CompanyDashboard = () => {
  // project listings and applicant data (persisted to localStorage)
  const [projects, setProjects] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [recommendations] = useState([]); // proactive matches
  const [analytics] = useState({ applicants: 0, skills: 0, demand: 0 });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('projects') || 'null');
    const storedApps = JSON.parse(localStorage.getItem('applications') || 'null');
    if (stored) setProjects(stored);
    if (storedApps) setApplicants(storedApps);
  }, []);

  const [showProjectDialog, setShowProjectDialog] = useState(false);
  const [projectForm, setProjectForm] = useState({ title: '', description: '', skills: '', duration: '' });

  const addProject = () => {
    const newP = { ...projectForm, id: Date.now() };
    const updated = [...projects, newP];
    setProjects(updated);
    localStorage.setItem('projects', JSON.stringify(updated));
    setProjectForm({ title: '', description: '', skills: '', duration: '' });
    setShowProjectDialog(false);
  };

  const deleteProject = (id) => {
    const updated = projects.filter(p => p.id !== id);
    setProjects(updated);
    localStorage.setItem('projects', JSON.stringify(updated));
  };

  const handleApplicantAction = (id, action) => {
    const updated = applicants.map(a => (a.id === id ? { ...a, status: action } : a));
    setApplicants(updated);
    localStorage.setItem('applications', JSON.stringify(updated));
  };

  // helper: refresh applicants from storage (useful if student applied)
  useEffect(() => {
    const storedApps = JSON.parse(localStorage.getItem('applications') || 'null');
    if (storedApps) setApplicants(storedApps);
  }, []);

  return (
    <Box sx={{ flexGrow: 1, bgcolor: '#f5f7f9', minHeight: '100vh' }}>
      {/* topbar */}
      <Paper square elevation={0} sx={{ px: 4, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #edf2f7' }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box sx={{ width: 40, height: 40, bgcolor: '#2563eb', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)' }}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 900 }}>F</Typography>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b', letterSpacing: '-0.5px' }}>FYP Connect</Typography>
        </Stack>
        <Stack direction="row" spacing={2}>
          <IconButton sx={{ border: '1px solid #e2e8f0' }}><Badge color="error" variant="dot"><NotificationsNone /></Badge></IconButton>
          <IconButton color="error" sx={{ border: '1px solid #fee2e2' }}><PowerSettingsNew fontSize="small" /></IconButton>
        </Stack>
      </Paper>

      <Container maxWidth="lg" sx={{ mt: 6 }}>
        <Grid container spacing={4}>
          {/* Project management */}
          <Grid item xs={12} md={8}>
            <Card elevation={0} sx={{ p: 4, borderRadius: 5, border: '1px solid #e2e8f0', bgcolor: '#fff' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>Project Lifecycle</Typography>
                <Button startIcon={<AddCircleOutline />} onClick={() => setShowProjectDialog(true)} sx={{ textTransform: 'none' }}>New Project</Button>
              </Stack>
              {projects.length ? (
                projects.map(p => (
                  <Paper key={p.id} sx={{ p: 2, mb: 2, position: 'relative' }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{p.title}</Typography>
                    <Typography variant="body2" color="text.secondary">{p.description}</Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }}>
                      {p.skills.split(',').map((s,i) => <Chip key={i} label={s.trim()} size="small" />)}
                    </Stack>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>Duration: {p.duration}</Typography>
                    <Stack direction="row" spacing={1} sx={{ position: 'absolute', top: 8, right: 8 }}>
                      <Tooltip title="Edit"><IconButton size="small"><Edit fontSize="small" /></IconButton></Tooltip>
                      <Tooltip title="Archive"><IconButton size="small" onClick={() => deleteProject(p.id)}><Delete fontSize="small" /></IconButton></Tooltip>
                    </Stack>
                  </Paper>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 6 }}>No projects posted yet.</Typography>
              )}
            </Card>
          </Grid>

          {/* Sidebar: AI matches, chat, analytics */}
          <Grid item xs={12} md={4}>
            <Stack spacing={4}>
              <Card elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #e2e8f0' }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                  <AutoAwesome sx={{ color: '#f59e0b' }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Candidate Matches</Typography>
                </Stack>
                {recommendations.length ? (
                  recommendations.map(r => <Typography key={r.id} variant="body2">{r.name} – {r.score}%</Typography>)
                ) : (
                  <Typography variant="body2" color="text.secondary">No recommendations yet.</Typography>
                )}
              </Card>

              <Card elevation={0} sx={{ p: 3, borderRadius: 5, bgcolor: '#1e293b', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                  <ChatBubbleOutline sx={{ color: '#38bdf8' }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Communication Hub</Typography>
                </Stack>
                <Typography variant="body2" sx={{ color: '#94a3b8' }}>Chat with candidates or schedule interviews.</Typography>
                <Button variant="contained" sx={{ bgcolor: '#334155', borderRadius: 3, textTransform: 'none', fontWeight: 700 }}>Open Chat</Button>
              </Card>

              <Card elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #e2e8f0' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1 }}>Analytics</Typography>
                <Typography variant="body2">Applicants: {analytics.applicants}</Typography>
                <Typography variant="body2">Skills: {analytics.skills}</Typography>
                <Typography variant="body2">Demand: {analytics.demand}</Typography>
              </Card>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* Project dialog */}
      <Dialog open={showProjectDialog} onClose={() => setShowProjectDialog(false)}>
        <DialogTitle>New Project</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1, minWidth: 400 }}>
            <TextField label="Title" fullWidth value={projectForm.title} onChange={e => setProjectForm({ ...projectForm, title: e.target.value })} />
            <TextField label="Description" fullWidth multiline rows={3} value={projectForm.description} onChange={e => setProjectForm({ ...projectForm, description: e.target.value })} />
            <TextField label="Skills (comma separated)" fullWidth value={projectForm.skills} onChange={e => setProjectForm({ ...projectForm, skills: e.target.value })} />
            <TextField label="Duration" fullWidth value={projectForm.duration} onChange={e => setProjectForm({ ...projectForm, duration: e.target.value })} />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowProjectDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={addProject}>Add</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CompanyDashboard;