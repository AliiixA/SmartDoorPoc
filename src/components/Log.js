import { List, ListItem, ListItemText, Card, CardContent, Typography } from '@mui/material';

export default function Log({ logs }) {
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom
          sx = {{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 400,  
          }}>
          Logs
        </Typography>
        <List>
          {logs.map((l, i) => <ListItem key={i}><ListItemText primary={l} /></ListItem>)}
        </List>
      </CardContent>
    </Card>
  );
}
