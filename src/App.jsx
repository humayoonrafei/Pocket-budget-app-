
import React, { useState, useEffect, useMemo } from 'react';
import { createTheme, ThemeProvider, Container, AppBar, Toolbar, Typography, Box, Fab, IconButton } from '@mui/material';
import {
  auth, db, appId, Timestamp
} from './firebase';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { Home, List, Add, BarChart, Settings } from '@mui/icons-material';

import LoadingScreen from './components/layout/LoadingScreen';
import HomePage from './pages/HomePage';
import FixedExpensesPage from './pages/FixedExpensesPage';
import AddTransactionPage from './pages/AddTransactionPage';
import TransactionsListPage from './pages/TransactionsListPage';
import SettingsPage from './pages/SettingsPage';
import ChartPage from './pages/ChartPage';

const theme = createTheme({
  palette: {
    primary: {
      main: '#7e57c2',
    },
    secondary: {
      main: '#ffab40',
    },
    background: {
      default: '#f4f5f7',
    },
  },
  typography: {
    fontFamily: "'Poppins', sans-serif",
    h5: {
      fontWeight: 'bold',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(45deg, #7e57c2 30%, #ffab40 90%)',
          boxShadow: '0 3px 5px 2px rgba(126, 87, 194, .3)',
        },
      },
    },
  },
});

const categorizationRules = {
  'Food & Drink': ['coffee', 'restaurant', 'food', 'groceries'],
  'Shopping': ['clothes', 'shoes', 'shopping'],
  'Transportation': ['gas', 'taxi', 'uber', 'lyft'],
  'Entertainment': ['movies', 'concert', 'games'],
  'Bills & Utilities': ['rent', 'internet', 'phone', 'electricity']
};

const getCategory = (description) => {
  if (!description) return 'Other';
  for (const category in categorizationRules) {
    for (const keyword of categorizationRules[category]) {
      if (description.toLowerCase().includes(keyword)) {
        return category;
      }
    }
  }
  return 'Other';
};

export default function App() {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [fixedExpenses, setFixedExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('expense');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        await signInAnonymously(auth);
      } catch (err) {
        console.error("Auth failed:", err);
      }
    };
    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const transRef = collection(db, 'artifacts', appId, 'users', user.uid, 'transactions');
    const unsubTrans = onSnapshot(transRef, (snapshot) => {
        const data = snapshot.docs.map(d => ({ 
          id: d.id, 
          ...d.data(),
          category: getCategory(d.data().description)
        }));
        data.sort((a, b) => (b.date?.seconds || 0) - (a.date?.seconds || 0));
        setTransactions(data);
    }, (error) => console.error("Snapshot error:", error));

    const fixedRef = collection(db, 'artifacts', appId, 'users', user.uid, 'fixedExpenses');
    const unsubFixed = onSnapshot(fixedRef, (snapshot) => {
        const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        setFixedExpenses(data);
        setLoading(false);
    }, (error) => console.error("Snapshot error:", error));

    return () => { unsubTrans(); unsubFixed(); };
  }, [user]);

  const stats = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((acc, c) => acc + c.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((acc, c) => acc + c.amount, 0);
    const balance = income - expense;

    return { 
      income, expense, balance,
      currentMonthName: new Date().toLocaleString('default', { month: 'long' })
    };
  }, [transactions]);

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    if (!amount || !description || !user) return;
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'transactions'), {
        amount: parseFloat(amount),
        description: description.trim(),
        type,
        date: Timestamp.now()
      });
      setAmount(''); setDescription(''); setActiveTab('home');
    } catch (err) { console.error(err); } finally { setIsSubmitting(false); }
  };

  const handleDeleteTransaction = async (id) => {
    if (!user || !id) return;
    await deleteDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'transactions', id));
  };
  
  const handleAddFixedExpense = async ({ name, amount }) => {
    if (!name || !amount || !user) return;
    try {
      await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'fixedExpenses'), {
        name: name.trim(), amount: parseFloat(amount)
      });
    } catch (err) { console.error(err); }
  };

  const handleDeleteFixedExpense = async (id) => {
    if (!user) return;
    await deleteDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'fixedExpenses', id));
  };

  const handlePayFixed = async (fixed) => {
    if (!user || !fixed) return;
    try {
      await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'transactions'), {
        amount: parseFloat(fixed.amount),
        description: fixed.name,
        type: 'expense',
        date: Timestamp.now()
      });
    } catch (err) { console.error(err); }
  };

  if (loading) return <LoadingScreen />;

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomePage stats={stats} transactions={transactions.slice(0, 5)} setDeleteId={handleDeleteTransaction} />;
      case 'list': return <TransactionsListPage transactions={transactions} setDeleteId={handleDeleteTransaction} />;
      case 'add': return <AddTransactionPage onAdd={handleAddTransaction} amount={amount} setAmount={setAmount} description={description} setDescription={setDescription} type={type} setType={setType} isSubmitting={isSubmitting} />;
      case 'chart': return <ChartPage transactions={transactions} />;
      case 'settings': return <><SettingsPage user={user} /><FixedExpensesPage fixedExpenses={fixedExpenses} onAddFixed={handleAddFixedExpense} onDeleteFixed={handleDeleteFixedExpense} onPayFixed={handlePayFixed} /></>;
      default: return <HomePage stats={stats} transactions={transactions.slice(0, 5)} setDeleteId={handleDeleteTransaction} />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="sm" disableGutters sx={{ display: 'flex', flexDirection: 'column', height: '100vh', bgcolor: 'background.default' }}>
        <AppBar position="static" color="transparent" elevation={0} sx={{ pt: 4, pb: 2, px: 2 }}>
          <Toolbar disableGutters>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="caption" color="primary" sx={{ fontWeight: 'bold' }}>{stats.currentMonthName.toUpperCase()}</Typography>
              <Typography variant="h5">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</Typography>
            </Box>
          </Toolbar>
        </AppBar>

        <Box sx={{ flexGrow: 1, overflowY: 'auto', px: 1, pb: 12 }}>
          {renderContent()}
        </Box>

        <AppBar position="fixed" sx={{ top: 'auto', bottom: 0, background: 'white', borderTop: '1px solid rgba(0,0,0,0.1)' }}>
          <Toolbar sx={{ display: 'flex', justifyContent: 'space-around' }}>
            <IconButton color={activeTab === 'home' ? 'primary' : 'default'} onClick={() => setActiveTab('home')}>
              <Home />
            </IconButton>
            <IconButton color={activeTab === 'list' ? 'primary' : 'default'} onClick={() => setActiveTab('list')}>
              <List />
            </IconButton>
            <Fab color="secondary" aria-label="add" onClick={() => setActiveTab('add')} sx={{ position: 'absolute', top: -30, left: 0, right: 0, margin: '0 auto' }}>
              <Add />
            </Fab>
            <Box sx={{ flexGrow: 0.5 }} />
            <IconButton color={activeTab === 'chart' ? 'primary' : 'default'} onClick={() => setActiveTab('chart')}>
              <BarChart />
            </IconButton>
            <IconButton color={activeTab === 'settings' ? 'primary' : 'default'} onClick={() => setActiveTab('settings')}>
              <Settings />
            </IconButton>
          </Toolbar>
        </AppBar>
      </Container>
    </ThemeProvider>
  );
}
