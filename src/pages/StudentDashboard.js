import React, { useState, useEffect } from 'react';
import {
  Box, Container, Grid, Card, Typography, Avatar, Chip, 
  Button, Divider, Paper, IconButton, Badge, Stack, Tooltip,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField
} from '@mui/material';
import {
  NotificationsNone, PowerSettingsNew, CloudUpload, ChatBubbleOutline, 
  AutoAwesome, AssignmentOutlined, AccountCircleOutlined, Stars
} from '@mui/icons-material';

const StudentDashboard = () => {
  // dynamic states for user, recommendations, applications
  const [userData, setUserData] = useState({ name: "Student Name", degree: "Computer Science", skills: [] });
  const [recommendations, setRecommendations] = useState([]);
  const [applications, setApplications] = useState([]);
  const [projects, setProjects] = useState([]);

  // search & discovery
  const [filters, setFilters] = useState({ domain: '', skills: '', duration: '', compensation: '' });
  const [searchResults, setSearchResults] = useState([]);

  // analytics placeholder data
  const [analytics] = useState({ trends: [], scoreHistory: [] });

  // load persisted data (projects + applications) and compute recommendations
  useEffect(() => {
    const storedProjects = JSON.parse(localStorage.getItem('projects') || 'null');
    const storedApplications = JSON.parse(localStorage.getItem('applications') || 'null');
    const storedUser = JSON.parse(localStorage.getItem('userData') || 'null');

    if (storedProjects) setProjects(storedProjects);
    else {
      // seed sample projects
      const seed = [
        { id: 1, title: 'NLP Resume Parser', description: 'Build an NLP resume parser', skills: 'NLP,Python', duration: '3 months', compensation: 'Unpaid' },
        { id: 2, title: 'React Dashboard', description: 'Create admin dashboard', skills: 'React,JS,Material-UI', duration: '2 months', compensation: 'Paid' }
      ];
      setProjects(seed);
      localStorage.setItem('projects', JSON.stringify(seed));
    }

    if (storedApplications) setApplications(storedApplications);
    if (storedUser) setUserData(storedUser);
  }, []);

  // recompute recommendations when projects or user skills change
  useEffect(() => {
    if (!projects.length) return;
    const recs = projects.map(p => {
      const projSkills = p.skills.split(',').map(s => s.trim().toLowerCase());
      const userSkills = (userData.skills || []).map(s => s.toLowerCase());
      const overlap = projSkills.filter(s => userSkills.includes(s)).length;
      const score = Math.round((overlap / Math.max(projSkills.length, 1)) * 100);
      return { ...p, score };
    }).sort((a,b) => b.score - a.score);
    setRecommendations(recs);
  }, [projects, userData]);

  return (
    <Box sx={{ flexGrow: 1, bgcolor: '#f5f7f9', minHeight: '100vh' }}>
      
      {/* 1. BALANCED TOPBAR */}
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
          
          {/* LEFT COLUMN: Profile & Skills (According to Document: Student Class) */}
          <Grid item xs={12} md={4}>
            <Card elevation={0} sx={{ borderRadius: 5, p: 4, border: '1px solid #e2e8f0', textAlign: 'center' }}>
              <Avatar sx={{ width: 100, height: 100, mx: 'auto', mb: 2, bgcolor: '#f0f7ff', color: '#2563eb', border: '4px solid #fff', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
                <AccountCircleOutlined sx={{ fontSize: 60 }} />
              </Avatar>
              
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>{userData.name || "Awaiting Profile..."}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>{userData.degree || "Department Not Linked"}</Typography>
              
              <Divider sx={{ my: 3 }} />
              
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, textAlign: 'left', color: '#64748b' }}>Technical Skills (NLP Scanned)</Typography>
              <Box sx={{ minHeight: '80px', display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {userData.skills.length > 0 ? (
                  userData.skills.map((s, i) => <Chip key={i} label={s} size="small" variant="outlined" />)
                ) : (
                  <Typography variant="caption" sx={{ color: '#94a3b8', mt: 2 }}>Upload Resume to extract skills</Typography>
                )}
              </Box>

              <Button 
                fullWidth 
                variant="contained" 
                startIcon={<CloudUpload />}
                sx={{ borderRadius: 3, py: 1.5, mt: 4, textTransform: 'none', fontWeight: 700, bgcolor: '#2563eb', boxShadow: 'none', '&:hover': { bgcolor: '#1d4ed8' } }}
              >
                Upload Resume / CV
              </Button>
            </Card>
          </Grid>

          {/* RIGHT COLUMN: AI Matches & Status (According to Document: AIMatchingService) */}
          <Grid item xs={12} md={8}>
            <Stack spacing={4}>
              
              {/* Top Section: AI Recommendations */}
              <Paper variant="outlined" sx={{ p: 4, borderRadius: 5, bgcolor: '#fff', border: '1px solid #e2e8f0' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <AutoAwesome sx={{ color: '#f59e0b' }} />
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>AI Project Recommendations</Typography>
                  </Stack>
                  <Tooltip title="Match Score based on Skills">
                    <Stars sx={{ color: '#cbd5e0' }} />
                  </Tooltip>
                </Stack>

                {recommendations.length > 0 ? (
                  <Box>
                    {recommendations.map(r => (
                      <Paper key={r.id} sx={{ p: 2, mb: 2 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{r.title}</Typography>
                            <Typography variant="body2" color="text.secondary">{r.description}</Typography>
                          </Box>
                          <Stack direction="column" alignItems="flex-end" spacing={1}>
                            <Chip label={`${r.score}% match`} color={r.score >= 60 ? 'success' : 'default'} />
                            <Button variant="contained" size="small" onClick={() => applyToProject(r)} sx={{ textTransform: 'none' }}>Apply</Button>
                          </Stack>
                        </Stack>
                      </Paper>
                    ))}
                  </Box>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 6, bgcolor: '#f8fafc', borderRadius: 4, border: '1px dashed #cbd5e0' }}>
                    <Typography variant="body1" sx={{ fontWeight: 700, color: '#64748b' }}>No Matches Found Yet</Typography>
                    <Typography variant="body2" color="text.secondary">Our NLP engine will suggest projects once you upload your CV.</Typography>
                  </Box>
                )}
              </Paper>

              {/* Analytics Card */}
              <Card elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #e2e8f0' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Your Analytics</Typography>
                <Typography variant="body2" color="text.secondary">Project match trends and score history will appear here.</Typography>
              </Card>

              {/* Advanced Search & Discovery */}
              <Paper variant="outlined" sx={{ p: 4, borderRadius: 5, bgcolor: '#fff', border: '1px solid #e2e8f0' }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>Find Projects</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={3}>
                    <TextField
                      fullWidth
                      label="Domain"
                      value={filters.domain}
                      onChange={e => setFilters({ ...filters, domain: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <TextField
                      fullWidth
                      label="Skills"
                      value={filters.skills}
                      onChange={e => setFilters({ ...filters, skills: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <TextField
                      fullWidth
                      label="Duration"
                      value={filters.duration}
                      onChange={e => setFilters({ ...filters, duration: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <TextField
                      fullWidth
                      label="Compensation"
                      value={filters.compensation}
                      onChange={e => setFilters({ ...filters, compensation: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button variant="contained" onClick={() => {/* perform search */}} sx={{ textTransform: 'none' }}>Search</Button>
                  </Grid>
                </Grid>
                {searchResults.length > 0 && (
                  <Box sx={{ mt: 3 }}>
                    {/* list searchResults here */}
                    <Typography variant="body2" color="text.secondary">{searchResults.length} results found</Typography>
                  </Box>
                )}
              </Paper>

              {/* Bottom Section: Balanced Applications & Messages */}
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Card elevation={0} sx={{ p: 3, borderRadius: 5, border: '1px solid #e2e8f0' }}>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                      <AssignmentOutlined sx={{ color: '#2563eb' }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Application Tracker</Typography>
                    </Stack>
                    {applications.length > 0 ? (
                      <TableContainer>
                        <Table size="small">
                          <TableHead>
                            <TableRow>
                              <TableCell>Project</TableCell>
                              <TableCell>Status</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {applications.map(a => (
                              <TableRow key={a.id}>
                                <TableCell>{a.project}</TableCell>
                                <TableCell>{a.status}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    ) : (
                      <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mt: 4 }}>No active applications</Typography>
                    )}
                  </Card>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <Card elevation={0} sx={{ p: 3, borderRadius: 5, bgcolor: '#1e293b', color: '#fff', minHeight: '200px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                        <ChatBubbleOutline sx={{ color: '#38bdf8' }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Communication Hub</Typography>
                      </Stack>
                      <Typography variant="body2" sx={{ color: '#94a3b8' }}>Connect with startups for project discussions.</Typography>
                    </Box>
                    <Button variant="contained" sx={{ bgcolor: '#334155', borderRadius: 3, textTransform: 'none', fontWeight: 700 }}>Open Messages</Button>
                  </Card>
                </Grid>
              </Grid>

            </Stack>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

// helper functions placed after component so code remains organized
function applyToProject(project) {
  // read existing applications and user from localStorage
  const storedApps = JSON.parse(localStorage.getItem('applications') || '[]');
  const storedUser = JSON.parse(localStorage.getItem('userData') || JSON.stringify({ name: 'Student Name' }));
  const projSkills = project.skills.split(',').map(s => s.trim().toLowerCase());
  const userSkills = (storedUser.skills || []).map(s => s.toLowerCase());
  const overlap = projSkills.filter(s => userSkills.includes(s)).length;
  const score = Math.round((overlap / Math.max(projSkills.length, 1)) * 100);
  const app = { id: Date.now(), project: project.title, student: storedUser.name || 'Student', status: 'Pending', score, timestamp: Date.now() };
  const updated = [app, ...storedApps];
  localStorage.setItem('applications', JSON.stringify(updated));
  // also notify: store in a per-project applicants list (company dashboard will read global applications)
  return app;
}

const AppBarHeader = () => null; // Using inline Paper for more control

export default StudentDashboard;