import React, { useState } from 'react';
import { Box, Button, Step, StepLabel, Stepper, Typography } from '@mui/material';
import Step1PersonalInfo from './Step1PersonalInfo';
import Step2AddressDetails from './Step2AddressDetails';
import Step3IdentityProof from './Step3IdentityProof';
import Step4FinancialDetails from './Step4FinancialDetails';

const steps = ['Personal Info', 'KYC Details', 'GST info', 'Warehouse Info'];

export default function StepperForm() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    address: '',
    city: '',
    idType: '',
    idNumber: '',
    income: '',
  });

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    console.log('Final Data:', formData);
    alert('Form submitted successfully!');
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return <Step1PersonalInfo data={formData} onChange={handleChange} />;
      case 1:
        return <Step2AddressDetails data={formData} onChange={handleChange} />;
      case 2:
        return <Step3IdentityProof data={formData} onChange={handleChange} />;
      case 3:
        return <Step4FinancialDetails data={formData} onChange={handleChange} />;
      default:
        return null;
    }
  };

  return (
    <Box sx={{ width: '60%', mx: 'auto', mt: 5, p: 3, boxShadow: 3, borderRadius: 2 }}>
      <Typography variant="h5" mb={3} textAlign="center">
        Create Account
      </Typography>

      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}><StepLabel>{label}</StepLabel></Step>
        ))}
      </Stepper>

      <Box mt={4}>{renderStepContent(activeStep)}</Box>

      <Box mt={3} display="flex" justifyContent="space-between">
        <Button disabled={activeStep === 0} onClick={handleBack}>Back</Button>
        {activeStep === steps.length - 1 ? (
          <Button variant="contained" onClick={handleSubmit}>Submit</Button>
        ) : (
          <Button variant="contained" onClick={handleNext}>Next</Button>
        )}
      </Box>
    </Box>
  );
}
