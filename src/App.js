import React from 'react';
import { AppBar, Toolbar, Typography, Container, Box, Button } from '@mui/material';

function App() {
  return (
    <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            FYP CONNECT
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm">
        <Box sx={{ mt: 10, textAlign: 'center', p: 4, backgroundColor: 'white', borderRadius: 2, boxShadow: 3 }}>
          <Typography variant="h4" color="primary" gutterBottom>
            Setup Success!
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Mubarak ho! Ab koi error nahi hai aur MUI sahi chal raha hai.
          </Typography>
          <Button variant="contained" color="primary">
            MUI Button Ready
          </Button>
        </Box>
      </Container>
    </div>
  );
}

export default App;