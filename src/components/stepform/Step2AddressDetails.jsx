import { Box, TextField } from '@mui/material';
import React from 'react';

export default function Step2AddressDetails({ data, onChange }) {
  return (
    <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
      <TextField label="Address" value={data.address} onChange={(e) => onChange('address', e.target.value)} />
      <TextField label="City" value={data.city} onChange={(e) => onChange('city', e.target.value)} />
      <TextField label="State" value={data.state} onChange={(e) => onChange('state', e.target.value)} />
      <TextField label="Zip Code" value={data.zip} onChange={(e) => onChange('zip', e.target.value)} />
    </Box>
  );
}
