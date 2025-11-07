import { Box, TextField, MenuItem } from '@mui/material';
import React from 'react';

export default function Step3IdentityProof({ data, onChange }) {
  return (
    <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
      <TextField
        select
        label="ID Type"
        value={data.idType}
        onChange={(e) => onChange('idType', e.target.value)}
      >
        <MenuItem value="Aadhar">Aadhar</MenuItem>
        <MenuItem value="PAN">PAN</MenuItem>
        <MenuItem value="Passport">Passport</MenuItem>
      </TextField>
      <TextField
        label="ID Number"
        value={data.idNumber}
        onChange={(e) => onChange('idNumber', e.target.value)}
      />
    </Box>
  );
}
