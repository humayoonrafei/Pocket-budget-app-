
import React from 'react';
import { List, Typography, Box } from '@mui/material';
import TransactionItem from '../components/ui/TransactionItem';

const TransactionsListPage = ({ transactions, setDeleteId }) => (
  <Box sx={{ p: 2 }}>
    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>Full History</Typography>
    <List disablePadding>
      {transactions.map(t => <TransactionItem key={t.id} item={t} onDelete={setDeleteId} />)}
    </List>
  </Box>
);

export default TransactionsListPage;
