
import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { Settings } from 'lucide-react';

const SettingsPage = ({ user }) => (
  <div style={{ padding: '20px' }}>
    <Card sx={{ borderRadius: '24px', boxShadow: 5 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Settings size={24} />
          <Typography variant="h5" sx={{ ml: 1, fontWeight: 'bold' }}>Account Info</Typography>
        </Box>
        <div>
          <Typography variant="caption" sx={{ textTransform: 'uppercase', fontWeight: 'bold', color: 'text.secondary' }}>User ID</Typography>
          <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: '12px', mt: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>
            <Typography variant="body2" component="code" sx={{ wordBreak: 'break-all' }}>
              {user?.uid || 'Authenticating...'}
            </Typography>
          </Box>
        </div>
      </CardContent>
    </Card>
  </div>
);

export default SettingsPage;
