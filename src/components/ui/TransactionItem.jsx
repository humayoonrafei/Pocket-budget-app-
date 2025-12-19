
import React from 'react';
import { ListItem, ListItemAvatar, Avatar, ListItemText, IconButton, Typography, Box } from '@mui/material';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';

const TransactionItem = ({ item, onDelete }) => {
  const isIncome = item.type === 'income';
  
  return (
    <ListItem 
      sx={{ 
        bgcolor: 'white', 
        borderRadius: '20px', 
        mb: 1.5, 
        p: 2,
        boxShadow: '0px 4px 12px rgba(0,0,0,0.05)',
        transition: 'box-shadow 0.3s ease, transform 0.2s ease',
        '&:hover': {
          boxShadow: '0px 6px 20px rgba(0,0,0,0.08)',
          transform: 'translateY(-2px)'
        }
      }}
    >
      <ListItemAvatar>
        <Avatar sx={{ bgcolor: isIncome ? 'success.light' : 'error.light', width: 48, height: 48 }}>
          {isIncome ? 
            <ArrowUp size={24} color="#1b5e20" /> : 
            <ArrowDown size={24} color="#c62828" />
          }
        </Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={<Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: 'text.primary' }}>{item.description}</Typography>}
        secondary={<Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.category}</Typography>}
      />
      <Box sx={{ textAlign: 'right', ml: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: 'bold', 
            color: isIncome ? 'success.dark' : 'text.primary'
          }}
        >
          {isIncome ? '+' : '-'}${Math.abs(item.amount).toFixed(2)}
        </Typography>
        <IconButton edge="end" aria-label="delete" onClick={() => onDelete(item.id)} sx={{ color: 'grey.400', '&:hover': { color: 'error.main' } }}>
          <Trash2 size={20} />
        </IconButton>
      </Box>
    </ListItem>
  );
};

export default TransactionItem;
