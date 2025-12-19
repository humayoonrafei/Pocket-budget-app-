
import React from 'react';
import { Box, TextField, Button, ToggleButtonGroup, ToggleButton, Typography, Paper } from '@mui/material';

const AddTransactionPage = ({ onAdd, amount, setAmount, description, setDescription, type, setType, isSubmitting }) => {
  const handleTypeChange = (event, newType) => {
    if (newType !== null) {
      setType(newType);
    }
  };

  return (
    <Paper elevation={4} sx={{ m: 2, borderRadius: '28px', p: 4, bgcolor: 'background.paper' }}>
      <form onSubmit={onAdd}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <ToggleButtonGroup
            value={type}
            exclusive
            onChange={handleTypeChange}
            aria-label="transaction type"
            fullWidth
            sx={{ 
              bgcolor: 'grey.200',
              borderRadius: '16px',
              p: 0.5
            }}
          >
            <ToggleButton value="expense" aria-label="expense" sx={{ flex: 1, borderRadius: '14px !important', border: 'none', fontWeight: 'bold', py: 1.5, '&.Mui-selected': { bgcolor: 'white', color: 'error.main', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' } }}>
              Expense
            </ToggleButton>
            <ToggleButton value="income" aria-label="income" sx={{ flex: 1, borderRadius: '14px !important', border: 'none', fontWeight: 'bold', py: 1.5, '&.Mui-selected': { bgcolor: 'white', color: 'success.main', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' } }}>
              Income
            </ToggleButton>
          </ToggleButtonGroup>

          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', textTransform: 'uppercase' }}>Amount</Typography>
            <TextField
              type="number"
              step="0.01"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              required
              fullWidth
              placeholder="0.00"
              variant="standard"
              sx={{ 
                '& .MuiInput-input': {
                  fontSize: '3rem', 
                  fontWeight: 'bold', 
                  color: 'text.primary' 
                },
                '& .MuiInput-underline:before': { borderBottom: '2px solid #e0e0e0' },
                '& .MuiInput-underline:after': { borderBottom: `2px solid ${type === 'expense' ? '#f44336' : '#4caf50'}` }
              }}
              InputProps={{
                startAdornment: <Typography variant="h4" sx={{ mr: 1, fontWeight: 'bold', color: 'grey.400' }}>$</Typography>,
                disableUnderline: true
              }}
            />
          </Box>
          
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', textTransform: 'uppercase' }}>Description</Typography>
            <TextField
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
              fullWidth
              placeholder={type === 'expense' ? 'What did you buy?' : 'Where did it come from?'}
              variant="filled"
              sx={{ borderRadius: '12px', '& .MuiFilledInput-root': { borderRadius: '12px', bgcolor: 'grey.100', '&:before, &:after': { display: 'none' } } }}
            />
          </Box>

          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            fullWidth
            size="large"
            sx={{
              py: 2,
              borderRadius: '16px',
              fontWeight: 'bold',
              fontSize: '1rem',
              color: 'white',
              boxShadow: `0 4px 14px 0 rgba(${type === 'expense' ? '244,67,54,0.38' : '76,175,80,0.38'})`,
              bgcolor: type === 'expense' ? 'error.main' : 'success.main',
              '&:hover': {
                bgcolor: type === 'expense' ? 'error.dark' : 'success.dark',
              },
            }}
          >
            {isSubmitting ? 'Logging...' : `Log ${type.charAt(0).toUpperCase() + type.slice(1)}`}
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default AddTransactionPage;
