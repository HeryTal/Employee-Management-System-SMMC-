import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Container, Box, TextField, Button, Typography, Avatar, Paper } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import './Login.css';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    // Ajoutez votre logique d'authentification ici
    if (username === 'user' && password === 'password') {
      onLogin();
    } else {
      alert('Nom d’utilisateur ou mot de passe incorrect');
    }
  };

  return (
    <Container 
      component="main" 
      maxWidth="xs" 
      sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh', 
        backgroundColor: '#004d40' // Couleur de fond vert sombre
      }}
    >
      <Paper 
        elevation={6} 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          p: 4, 
          borderRadius: 3, 
          backgroundColor: 'rgba(255, 255, 255, 0.9)', // Fond légèrement transparent
          maxWidth: '400px',
          width: '100%',
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5" sx={{ textAlign: 'center', mb: 2 }}>
          Connexion
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="username"
            label="Nom d’utilisateur"
            name="username"
            autoComplete="username"
            autoFocus
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Mot de passe"
            type="password"
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 2, borderRadius: '10px', bgcolor: 'primary.main', color: 'white' }}
          >
            Se connecter
          </Button>
          <Typography variant="body2" sx={{ textAlign: 'center', mt: 2 }}>
            <a href="#" style={{ textDecoration: 'none', color: 'primary.main' }}>
              Mot de passe oublié ?
            </a>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

Login.propTypes = {
  onLogin: PropTypes.func.isRequired,
};

export default Login;
