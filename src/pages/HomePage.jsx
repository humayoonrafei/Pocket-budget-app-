
import React from 'react';
import { Card, CardContent, Typography, Grid, List, ListItem, ListItemText, ListItemAvatar, Avatar } from '@mui/material';
import { Lock, TrendingDown } from 'lucide-react';

const HomePage = ({ stats, transactions, setDeleteId }) => (
  <div style={{ padding: '20px' }}>
    <Card sx={{ mb: 2, borderRadius: '16px', boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h5" component="div">Total Balance</Typography>
        <Typography variant="h3" component="div" sx={{ fontWeight: 'bold' }}>${(stats?.balance ?? 0).toFixed(2)}</Typography>
      </CardContent>
    </Card>
    <Grid container spacing={2} sx={{ mb: 2 }}>
      <Grid xs={6}>
        <Card sx={{ borderRadius: '16px', boxShadow: 3 }}>
          <CardContent>
            <Lock />
            <Typography>Reserved</Typography>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>${(stats?.reservedAmount ?? 0).toFixed(2)}</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid xs={6}>
        <Card sx={{ borderRadius: '16px', boxShadow: 3 }}>
          <CardContent>
            <TrendingDown />
            <Typography>Spent</Typography>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>${(stats?.expense ?? 0).toFixed(2)}</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
    <Card sx={{ mb: 2, borderRadius: '16px', boxShadow: 3 }}>
      <CardContent>
        <Typography>Daily Allowance</Typography>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>${(stats?.dailyAllowance ?? 0).toFixed(0)}</Typography>
      </CardContent>
    </Card>
    <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>Recent</Typography>
    <List>
      {(transactions || []).slice(0, 5).map(t => (
        <ListItem key={t.id} sx={{ bgcolor: 'background.paper', borderRadius: '8px', mb: 1, boxShadow: 1 }}>
          <ListItemAvatar>
            <Avatar>
              {/* You can add icons based on category here */}
            </Avatar>
          </ListItemAvatar>
          <ListItemText primary={t.note} secondary={`$${(t?.amount ?? 0).toFixed(2)}`} />
        </ListItem>
      ))}
    </List>
  </div>
);

export default HomePage;
