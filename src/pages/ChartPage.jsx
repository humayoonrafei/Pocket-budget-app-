
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, Typography } from '@mui/material';

const ChartPage = ({ transactions }) => {
  const expenseData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.description);
      if (existing) {
        existing.value += t.amount;
      } else {
        acc.push({ name: t.description, value: t.amount });
      }
      return acc;
    }, []);

  const COLORS = ['#7e57c2', '#ffab40', '#f44336', '#4caf50', '#2196f3', '#9c27b0'];

  return (
    <Card sx={{ m: 2, borderRadius: '24px', boxShadow: 5, height: '450px' }}>
      <CardContent>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>Spending by Category</Typography>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={expenseData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {expenseData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default ChartPage;
