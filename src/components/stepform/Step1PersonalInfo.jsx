import { Box, TextField, Radio, RadioGroup, FormControlLabel, FormLabel } from '@mui/material';
import React from 'react';

export default function Step1PersonalInfo({ data, onChange }) {
  return (
    <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
      <TextField
        label="Full Name"
        value={data.fullName}
        onChange={(e) => onChange('fullName', e.target.value)}
        required
      />
      <TextField
        label="Email"
        value={data.email}
        onChange={(e) => onChange('email', e.target.value)}
        required
      />
      <TextField
        label="Password"
        type="password"
        value={data.password}
        onChange={(e) => onChange('password', e.target.value)}
        required
      />
      <TextField
        label="Confirm Password"
        type="password"
        value={data.password}
        onChange={(e) => onChange('confirmPassword', e.target.value)}
        required
      />
      <Box>
        <FormLabel>Gender</FormLabel>
        <RadioGroup row onChange={(e) => onChange('gender', e.target.value)}>
          <FormControlLabel value="female" control={<Radio />} label="Female" />
          <FormControlLabel value="male" control={<Radio />} label="Male" />
        </RadioGroup>
      </Box>
    </Box>
  );
}
