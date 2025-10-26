import React from 'react';
import { CssBaseline, Container, Typography } from '@mui/material';

const App: React.FC = () => {
  return (
    <>
      <CssBaseline />
      <Container sx={{ paddingTop: 4 }}>
        <Typography variant='h4'>Event Management System</Typography>
        <Typography></Typography>
      </Container>
    </>
  );
};

export default App;
