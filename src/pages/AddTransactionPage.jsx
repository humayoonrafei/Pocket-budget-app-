
import React from 'react';
import { Card, CardContent, TextField, Button, ToggleButtonGroup, ToggleButton, Typography } from '@mui/material';

const AddTransactionPage = ({ onAdd, amount, setAmount, description, setDescription, type, setType, isSubmitting }) => {
  const handleTypeChange = (event, newType) => {
    if (newType !== null) {
      setType(newType);
    }
  };

  return (
    <Card sx={{ m: 2, borderRadius: '24px', boxShadow: 5 }}>
      <CardContent sx={{ p: 4 }}>
        <form onSubmit={onAdd}>
          <ToggleButtonGroup
            value={type}
            exclusive
            onChange={handleTypeChange}
            aria-label="transaction type"
            fullWidth
            sx={{ mb: 4 }}
          >
            <ToggleButton value="expense" aria-label="expense" sx={{ borderRadius: '12px 0 0 12px', fontWeight: 'bold' }}>
              Expense
            </ToggleButton>
            <ToggleButton value="income" aria-label="income" sx={{ borderRadius: '0 12px 12px 0', fontWeight: 'bold' }}>
              Income
            </ToggleButton>
          </ToggleButtonGroup>

          <TextField
            label="Amount"
            type="number"
            step="0.01"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            required
            fullWidth
            sx={{ mb: 4, input: { fontSize: '2rem', fontWeight: 'bold' } }}
            InputProps={{
              startAdornment: <Typography variant="h4" sx={{ mr: 1, fontWeight: 'bold' }}>$</Typography>,
            }}
          />

          <TextField
            label="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
            fullWidth
            sx={{ mb: 4 }}
          />

          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            fullWidth
            size="large"
            sx={{
              py: 1.5,
              borderRadius: '16px',
              fontWeight: 'bold',
              backgroundColor: type === 'expense' ? '#f44336' : '#4caf50',
              '&:hover': {
                backgroundColor: type === 'expense' ? '#d32f2f' : '#388e3c',
              },
            }}
          >
            {isSubmitting ? 'Logging...' : `LOG ${type.toUpperCase()}`}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddTransactionPage;
