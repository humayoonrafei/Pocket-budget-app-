
import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

const StatCard = ({ title, value, type, icon: Icon, subtext }) => {
  const styles = {
    balance: { backgroundColor: '#7e57c2', color: 'white' },
    income: { backgroundColor: 'white', color: '#4caf50' },
    expense: { backgroundColor: 'white', color: '#f44336' },
    reserved: { backgroundColor: '#424242', color: 'white' }
  };

  return (
    <Card sx={{ ...styles[type], borderRadius: '16px', boxShadow: 3, height: '100%' }}>
      <CardContent>
        <Icon size={18} />
        <Typography sx={{ textTransform: 'uppercase', opacity: 0.7, fontSize: '0.75rem', fontWeight: 'bold' }}>
          {title}
        </Typography>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{value}</Typography>
        {subtext && (
          <Typography sx={{ opacity: 0.8, fontSize: '0.8rem' }}>
            {subtext}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;
