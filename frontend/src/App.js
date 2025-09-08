import { useState, useEffect } from 'react';
import { Box, Paper, Typography, Grid, Button } from '@mui/material';
import UserManagement from './components/UserManagement';
import Log from './components/Log';
import MetricsCard from './components/MetricsCard';
import FlashCardModal from './components/FlashCardModal';
import { getUsers, addUser } from './api';

function App() {
  const [logs, setLogs] = useState([]);
  const [users, setUsers] = useState([]);
  const [doorOpenCount, setDoorOpenCount] = useState(0);
  const [flashOpen, setFlashOpen] = useState(false);

  // Charger users depuis l’API au montage
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersFromApi = await getUsers();
        setUsers(usersFromApi);
      } catch (err) {
        console.error("Erreur récupération utilisateurs:", err);
      }
    };
    fetchUsers();
  }, []);

  const addLog = (message) => {
    const text = typeof message === "string" ? message : JSON.stringify(message);
    setLogs((prev) => [text, ...prev]);
    if (message.toLowerCase().includes('ouverte')) {
      setDoorOpenCount((c) => c + 1);
    }
  };

  const handleAddUser = async (user) => {
    try {
      console.log("Ajout utilisateur:", user);
      const newUser = await addUser({
        first_name: user.name,
        last_name: user.surname,
      });
      setUsers((prev) => [...prev, newUser]);
      addLog(`Nouvel utilisateur ajouté : ${user.first_name} ${user.last_name}`);
    } catch (err) {
      console.error("Erreur ajout utilisateur:", err);
      addLog(`Erreur ajout utilisateur: ${err.message}`);
    }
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

        <Button
          onClick={() => setFlashOpen(true)}
          sx={{
            alignSelf: 'center',
            mb: 2,
            px: 4,
            py: 1.5,
            fontWeight: 600,
            color: '#fff',
            background: 'linear-gradient(90deg, #667eea, #764ba2)',
            borderRadius: 3,
            textTransform: 'none',
            '&:hover': {
              background: 'linear-gradient(90deg, #764ba2, #667eea)',
            },
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        >
          Flasher une carte
        </Button>

        {/* Metrics */}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <MetricsCard title="Utilisateurs" value={users.length} color="#667eea" />
          </Grid>
          <Grid item xs={12} sm={4}>
            <MetricsCard title="Logs" value={logs.length} color="#10b981" />
          </Grid>
          <Grid item xs={12} sm={4}>
            <MetricsCard title="Ouvertures de porte" value={doorOpenCount} color="#f59e0b" />
          </Grid>
        </Grid>

        {/* Dashboard */}
        <Box
          sx={{
            display: 'flex',
            flex: 1,
            flexDirection: { xs: 'column', md: 'row' },
            gap: 3,
            minHeight: 0,
          }}
        >
          <Box
            sx={{
              flex: 1,
              borderRadius: 3,
              backdropFilter: 'blur(12px)',
              background: 'rgba(255, 255, 255, 0.7)',
              p: 2,
              minHeight: 0,
              overflowY: 'auto',
              '&:hover': { transform: 'scale(1.01)' },
              transition: '0.3s',
            }}
          >
            <UserManagement users={users} setUsers={setUsers} addLog={addLog} />
          </Box>

          <Box
            sx={{
              flex: 1,
              borderRadius: 3,
              backdropFilter: 'blur(12px)',
              background: 'rgba(255, 255, 255, 0.7)',
              p: 2,
              minHeight: 0,
              overflowY: 'auto',
              '&:hover': { transform: 'scale(1.01)' },
              transition: '0.3s',
            }}
          >
            <Log logs={logs} />
          </Box>
        </Box>

        {/* Modal Flash Card */}
        <FlashCardModal
          open={flashOpen}
          onClose={() => setFlashOpen(false)}
          onSave={handleAddUser}
        />
      </Paper>
    </Box>
  );
}

export default App;
