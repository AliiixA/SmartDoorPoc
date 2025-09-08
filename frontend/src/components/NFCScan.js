// components/NFCScan.js
import { useState } from 'react';
import { Card, CardContent, Typography, Button, TextField } from '@mui/material';

export default function NFCScan({ users, addLog }) {
  const [uidInput, setUidInput] = useState('');
  const [lastScan, setLastScan] = useState(null);

  const handleScan = () => {
    const user = users.find(u => u.uid === uidInput);
    if (user) {
      if (!user.blocked) {
        addLog(`Carte ${uidInput} reconnue: ${user.name}, accès autorisé ✅`);
      } else {
        addLog(`Carte ${uidInput} reconnue: ${user.name}, accès refusé ❌`);
      }
    } else {
      addLog(`Carte ${uidInput} non reconnue ❌`);
    }
    setLastScan(uidInput);
    setUidInput('');
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom
          sx = {{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 400,  
          }}>Scanner une carte NFC</Typography>
        <TextField
          label="UID de la carte"
          value={uidInput}
          onChange={(e) => setUidInput(e.target.value)}
          size="small"
          sx={{ mr: 1 }}
        />
        <Button variant="contained" onClick={handleScan}>Simuler scan</Button>
        {lastScan && <Typography sx={{ mt: 1 }}>Dernière carte scannée: {lastScan}</Typography>}
      </CardContent>
    </Card>
  );
}
