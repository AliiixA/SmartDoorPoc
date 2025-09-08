import { useState } from 'react';
import { Box, Paper, Typography, Grid } from '@mui/material';
import DoorControl from './components/DoorControl';
import UserManagement from './components/UserManagement';
import Log from './components/Log';
import MetricsCard from './components/MetricsCard';

function App() {
  const [logs, setLogs] = useState([]);
  const [users, setUsers] = useState([
    { uid: 'AB-CD-EF-12', name: 'User 1', blocked: false },
    { uid: '34-56-78-90', name: 'User 2', blocked: false }
  ]);
  const [doorOpenCount, setDoorOpenCount] = useState(0);

  const addLog = (message) => {
    setLogs((prev) => [message, ...prev]);
    if (message.toLowerCase().includes('ouverte')) setDoorOpenCount((c) => c + 1);
  };

  return (
    <Box
      sx={{
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
        fontFamily: 'Poppins, sans-serif',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: { xs: '95%', md: '90%' },
          height: '95vh',
          maxWidth: 1400,
          borderRadius: '24px',
          backdropFilter: 'blur(12px)',
          background: 'rgba(255, 255, 255, 0.7)',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          p: 3,
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          sx={{
            fontWeight: 400,
            background: 'linear-gradient(90deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          SmartDoor
        </Typography>

        {/* Metrics */}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <MetricsCard title="Utilisateurs" value={users.length} color="#667eea" />
          </Grid>
          <Grid item xs={12} sm={4}>
            <MetricsCard title="Logs" value={logs.length} color="#10b981" />
          </Grid>
          <Grid item xs={12} sm={4}>
            <MetricsCard title="Portes ouvertes" value={doorOpenCount} color="#f59e0b" />
          </Grid>
        </Grid>

        {/* Dashboard */}
        <Box
          sx={{
            display: 'flex',
            flex: 1,
            flexDirection: { xs: 'column', md: 'row' },
            gap: 3,
            minHeight: 0, // important pour overflow auto
          }}
        >
          {/* Colonne gauche */}
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
              minHeight: 0, // important pour overflow auto
              overflow: 'auto',
            }}
          >
            <DoorControl users={users} addLog={addLog} />
            <UserManagement users={users} setUsers={setUsers} addLog={addLog} />
          </Box>

          {/* Colonne droite : Logs */}
          <Box
            sx={{
              flex: 1,
              borderRadius: 3,
              backdropFilter: 'blur(12px)',
              background: 'rgba(255, 255, 255, 0.7)',
              p: 2,
              minHeight: 0,
              overflowY: 'auto', // scroll uniquement si nécessaire
            }}
          >
            <Log logs={logs} />
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

export default App;
