import { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  Typography
} from '@mui/material';

export default function FlashCardModal({ open, onClose, onSave }) {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [id, setId] = useState(generateId());

  function generateId() {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
  }

  const handleSave = () => {
    if (!name || !surname) return; // validation simple
    onSave({ name, surname, uid: id, blocked: false });
    setName('');
    setSurname('');
    setId(generateId());
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ textAlign: 'center', fontWeight: 700 }}>📇 Flasher une carte</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <TextField
            label="Nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            variant="outlined"
          />
          <TextField
            label="Prénom"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            fullWidth
            variant="outlined"
          />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography sx={{ fontWeight: 500 }}>ID généré :</Typography>
            <Box
              sx={{
                px: 2,
                py: 1,
                borderRadius: 2,
                background: 'rgba(0,0,0,0.05)',
                fontWeight: 700,
                fontFamily: 'monospace',
                flex: 1,
                textAlign: 'center'
              }}
            >
              {id}
            </Box>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', gap: 2, pb: 3 }}>
        <Button onClick={onClose} sx={{ color: '#777' }}>
          Annuler
        </Button>
        <Button
          variant="contained"
          onClick={handleSave}
          sx={{
            background: 'linear-gradient(90deg, #667eea, #764ba2)',
            px: 4,
            py: 1.2,
            fontWeight: 600,
            '&:hover': {
              background: 'linear-gradient(90deg, #764ba2, #667eea)'
            }
          }}
        >
          Enregistrer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
