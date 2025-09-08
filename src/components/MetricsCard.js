// components/MetricsCard.js
import { Card, CardContent, Typography, Box } from '@mui/material';

export default function MetricsCard({ title, value, color }) {
  return (
    <Card sx={{ minHeight: 100, transition: '0.3s', '&:hover': { transform: 'scale(1.03)' } }}>
      <CardContent>
        <Typography variant="subtitle2" color="textSecondary" 
          sx = {{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 400,  
          }}>
            {title}
          </Typography>
        <Box sx={{ mt: 1 }}>
          <Typography variant="h4" color={color}>{value}</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
