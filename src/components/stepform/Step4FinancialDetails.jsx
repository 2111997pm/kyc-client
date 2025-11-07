import { Box, TextField } from '@mui/material';
import React from 'react';

export default function Step4FinancialDetails({ data, onChange }) {
  return (
    <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
      <TextField label="Bank Name" value={data.bank} onChange={(e) => onChange('bank', e.target.value)} />
      <TextField label="Account Number" value={data.accountNumber} onChange={(e) => onChange('accountNumber', e.target.value)} />
      <TextField label="IFSC Code" value={data.ifsc} onChange={(e) => onChange('ifsc', e.target.value)} />
      <TextField label="Annual Income" value={data.income} onChange={(e) => onChange('income', e.target.value)} />
    </Box>
  );
}
