import { List, ListItem, ListItemText, Switch, Typography, Card, CardContent } from '@mui/material';

export default function UserManagement({ users, setUsers, addLog }) {
  const toggleBlock = (uid) => {
    setUsers(users.map(u => u.uid === uid ? { ...u, blocked: !u.blocked } : u));
    const user = users.find(u => u.uid === uid);
    addLog(`${user.name} est ${user.blocked ? 'débloqué' : 'bloqué'} 😎`);
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom
        sx = {{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 400,  
          }}>
          Gestion des utilisateurs</Typography>
        <List>
          {users.map(u => (
            <ListItem key={u.uid} secondaryAction={
              <Switch checked={u.blocked} onChange={() => toggleBlock(u.uid)} />
            }>
              <ListItemText primary={`${u.name} [${u.uid}]`} secondary={u.blocked ? 'Bloqué' : 'Autorisé'} />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}
