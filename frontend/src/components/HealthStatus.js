import React, { useEffect, useState } from 'react';
import { getHealth } from '../api';
import { Box, Typography, List, ListItem, ListItemText, Paper } from '@mui/material';

const HealthStatus = () => {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchHealth() {
      try {
        const data = await getHealth();
        setHealth(data);
      } catch (err) {
        setError('Failed to fetch health status');
      }
    }
    fetchHealth();
  }, []);

  if (error) return <Typography color="error">{error}</Typography>;

  if (!health) return <Typography>Loading health status...</Typography>;

  return (
    <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Middleware Health Status
      </Typography>
      <Typography>Status: {health.status}</Typography>
      <Typography>Keystore: {health.keystore}</Typography>
      <Typography>Plugins:</Typography>
      <List dense>
        {health.plugins.map((plugin) => (
          <ListItem key={plugin} disablePadding>
            <ListItemText primary={plugin} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default HealthStatus;
