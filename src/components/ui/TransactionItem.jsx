
import React from 'react';
import { ListItem, ListItemAvatar, Avatar, ListItemText, IconButton, Typography } from '@mui/material';
import { TrendingUp, TrendingDown, Trash2 } from 'lucide-react';

const TransactionItem = ({ item, onDelete }) => (
  <ListItem
    sx={{ 
      bgcolor: 'background.paper', 
      borderRadius: '16px', 
      mb: 1, 
      boxShadow: 3,
      '&:hover': {
        boxShadow: 6,
      },
    }}
    secondaryAction={
      <IconButton edge="end" aria-label="delete" onClick={() => onDelete(item.id)}>
        <Trash2 size={20} color="#f44336" />
      </IconButton>
    }
  >
    <ListItemAvatar>
      <Avatar sx={{ bgcolor: item.type === 'income' ? '#4caf50' : '#f44336' }}>
        {item.type === 'income' ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
      </Avatar>
    </ListItemAvatar>
    <ListItemText
      primary={<Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>{item.description}</Typography>}
      secondary={item.date?.seconds ? new Date(item.date.seconds * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Just now'}
    />
    <Typography variant="h6" sx={{ fontWeight: 'bold', color: item.type === 'income' ? '#4caf50' : '#f44336' }}>
      {item.type === 'income' ? '+' : '-'}${Math.abs(item.amount).toFixed(2)}
    </Typography>
  </ListItem>
);

export default TransactionItem;
