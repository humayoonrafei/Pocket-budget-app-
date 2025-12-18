
import React, { useState } from 'react';
import { Card, CardContent, Button, TextField, List, ListItem, ListItemText, IconButton, Typography } from '@mui/material';
import { Trash2 } from 'lucide-react';

const FixedExpensesPage = ({ fixedExpenses, onAddFixed, onDeleteFixed, onPayFixed }) => {
  const [showFixedForm, setShowFixedForm] = useState(false);
  const [fixedName, setFixedName] = useState('');
  const [fixedAmount, setFixedAmount] = useState('');

  const handleAddSubmit = (e) => {
    e.preventDefault();
    onAddFixed({ name: fixedName, amount: fixedAmount });
    setFixedName('');
    setFixedAmount('');
    setShowFixedForm(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <Button 
        variant="contained" 
        fullWidth 
        onClick={() => setShowFixedForm(!showFixedForm)} 
        sx={{ mb: 2, borderRadius: '16px', py: 1.5, fontWeight: 'bold' }}
      >
        + Add Bill
      </Button>
      {showFixedForm && (
        <Card sx={{ mb: 2, borderRadius: '24px', boxShadow: 5 }}>
          <CardContent>
            <form onSubmit={handleAddSubmit}>
              <TextField label="Name" value={fixedName} onChange={e => setFixedName(e.target.value)} required fullWidth sx={{ mb: 2 }} />
              <TextField label="Amount" type="number" value={fixedAmount} onChange={e => setFixedAmount(e.target.value)} required fullWidth sx={{ mb: 2 }} />
              <Button type="submit" variant="contained" fullWidth sx={{ borderRadius: '12px', fontWeight: 'bold' }}>Save</Button>
            </form>
          </CardContent>
        </Card>
      )}
      <List>
        {fixedExpenses.map(fe => (
          <ListItem 
            key={fe.id} 
            sx={{ bgcolor: 'background.paper', borderRadius: '16px', mb: 1, boxShadow: 3 }}
            secondaryAction={
              <>
                <Button variant="outlined" size="small" onClick={() => onPayFixed(fe)} sx={{ mr: 1, borderRadius: '12px' }}>Pay</Button>
                <IconButton edge="end" aria-label="delete" onClick={() => onDeleteFixed(fe.id)}>
                  <Trash2 size={20} color="#f44336" />
                </IconButton>
              </>
            }
          >
            <ListItemText 
              primary={<Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>{fe.name}</Typography>}
              secondary={`$${fe.amount}`}
            />
          </ListItem>
        ))}
      </List>
   </div>
  );
};

export default FixedExpensesPage;
