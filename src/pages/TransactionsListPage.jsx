
import React from 'react';
import { List, Typography } from '@mui/material';
import TransactionItem from '../components/ui/TransactionItem';

const TransactionsListPage = ({ transactions, setDeleteId }) => (
  <div style={{ padding: '20px' }}>
    <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>All Transactions</Typography>
    <List>
      {transactions.map(t => <TransactionItem key={t.id} item={t} onDelete={setDeleteId} />)}
    </List>
  </div>
);

export default TransactionsListPage;
