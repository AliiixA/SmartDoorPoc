import { List, ListItem, ListItemText, Typography, Chip, Box } from '@mui/material';

export default function Log({ logs }) {
  return (
    <Box>
      <Typography
        variant="h6"
        gutterBottom
        sx={{
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 100,
          mb: 2,
        }}
      >
        📜 Historique des logs
      </Typography>

      <List sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {logs.length === 0 && (
          <Typography variant="body2" color="text.secondary" align="center">
            Aucun log pour le moment
          </Typography>
        )}

        {logs.map((logItem, i) => {
          // Si le log est un objet, prends logItem.text sinon logItem
          const log = typeof logItem === 'string' ? logItem : logItem.text || JSON.stringify(logItem);

          // petite logique de style selon message
          let color = 'default';
          const lower = log.toLowerCase();
          if (lower.includes('ajouté')) color = 'success';
          else if (lower.includes('ouverte')) color = 'warning';
          else if (lower.includes('bloqué')) color = 'error';

          // optionnel : récupérer la date si logItem.date existe
          const timestamp = logItem.date ? new Date(logItem.date) : new Date();

          return (
            <ListItem
              key={i}
              sx={{
                borderRadius: 2,
                bgcolor: 'rgba(255,255,255,0.6)',
                boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                px: 2,
                py: 1,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Chip
                label={timestamp.toLocaleTimeString()}
                size="small"
                color={color}
                sx={{ mr: 2, fontSize: '0.75rem' }}
              />
              <ListItemText
                primary={log}
                primaryTypographyProps={{
                  fontSize: '0.9rem',
                  fontFamily: 'Poppins, sans-serif',
                }}
              />
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}
