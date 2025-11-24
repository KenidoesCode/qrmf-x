import React, { useEffect, useState } from 'react';
import { getBenchmark } from '../api';
import { Paper, Typography, Box } from '@mui/material';

const Benchmark = () => {
  const [benchmark, setBenchmark] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBenchmark() {
      try {
        const data = await getBenchmark();
        setBenchmark(data);
      } catch (err) {
        setError('Failed to fetch benchmark data');
      }
    }
    fetchBenchmark();
  }, []);

  if (error) return <Typography color="error">{error}</Typography>;

  if (!benchmark) return <Typography>Loading benchmark data...</Typography>;

  return (
    <Paper elevation={3} sx={{ p: 2, mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        Diagnostics Benchmark Summary
      </Typography>
      <Typography>Calls: {benchmark.calls}</Typography>
      <Typography>Average Time: {benchmark.avgTimeMs} ms</Typography>
      <Box sx={{ mt: 2, fontFamily: 'monospace', whiteSpace: 'pre-wrap', maxHeight: 300, overflow: 'auto' }}>
        <Typography variant="subtitle1">Last Entry:</Typography>
        <Typography variant="body2">{JSON.stringify(benchmark.last, null, 2)}</Typography>
      </Box>
    </Paper>
  );
};

export default Benchmark;
