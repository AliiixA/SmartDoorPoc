// components/DoorControl.js
import { useState } from 'react';
import { Card, CardContent, Typography, Button } from '@mui/material';

export default function DoorControl({ users, addLog }) {
  const [isOpen, setIsOpen] = useState(false); // state local

  const handleToggle = () => {
    const allowedUsers = users.filter(u => !u.blocked);
    if (!isOpen && allowedUsers.length > 0) {
      setIsOpen(true);
      addLog(`✅ Porte ouverte pour ${allowedUsers[0].name}`);
    } else if (!isOpen && allowedUsers.length === 0) {
      addLog('❌ Accès refusé');
    } else {
      setIsOpen(false);
      addLog('🚪 Porte fermée');
    }
  };

  return (
    <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom
          sx = {{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 400,  
          }}>
          {isOpen ? '🚪 La porte est ouverte !' : '🚪 La porte est fermée'}
        </Typography>
        <Button
          variant="contained"
          color={isOpen ? 'error' : 'primary'}
          onClick={handleToggle}
        >
          {isOpen ? 'Fermer la porte' : 'Ouvrir la porte'}
        </Button>
      </CardContent>
    </Card>
  );
}
