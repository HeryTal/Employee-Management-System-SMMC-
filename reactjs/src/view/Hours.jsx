import React, { useState } from 'react';
import { AppBar, Toolbar, TextField, Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const createData = (id, name, department, hours) => {
  return { id, name, department, hours };
};

const rows = [
  createData(18033, 'LALA FRANCKLIN ERIC', 'TAMATAVE/SMMC/SIEGE/DIRECTION GENERALE/DEPARTEMENT SECURITE ET SURETE', 5.6),
  createData(1989031, 'RAZAFIMARO FIDELYS', 'TAMATAVE/SMMC/SIEGE/DIRECTION DAF/DEPARTEMENT ADM ET GEST PATR', 3.3),
  createData(1990003, 'RAKOTOMAVO PHILIPPSON R', 'TAMATAVE/SMMC/SIEGE/DIRECTION APPUI GESTION', 4.5),
  createData(1994031, 'MANJOSOA FILERA', 'TAMATAVE/SMMC/SIEGE/DIRECTION RH', 7.7),
  createData(1997049, 'DODA RATOVOHERY', 'TAMATAVE/SMMC/SIEGE/DIRECTION RH/DEPARTEMENT ADMIN PERS', 8.6),
  createData(1997119, 'RAVELOSON EMILIENNE KALOZAFY', '	TAMATAVE/SMMC/SIEGE/DIRECTION RH/DEPARTEMENT ADMIN PERS', 6.3),
  createData(2008018, 'SAMPIVONY RENE', 'TAMATAVE/SMMC/SIEGE/DIRECTION GENERALE/DEPARTEMENT SECURITE ET SURETE', 7.5),
  createData(2015001, 'RAOERISON RIJA', 'TAMATAVE/SMMC/SIEGE/DIRECTION DAF/DEPARTEMENT FINANCE', 2.7),

];

const Hours = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredRows = rows.filter(row => 
    row.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    row.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <SearchIcon />
          <TextField
            variant="outlined"
            placeholder="Search…"
            value={searchTerm}
            onChange={handleSearchChange}
            style={{ marginLeft: '16px', flex: 1, backgroundColor: 'white', borderRadius: '4px' }}
          />
        </Toolbar>
      </AppBar>
      <Container style={{ marginTop: '24px' }}>
        <Typography variant="h4" gutterBottom>
          Employee Hours
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Hours Worked</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell style={{color:"#0531b0"}}>{row.department}</TableCell>
                  <TableCell>{row.hours}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </div>
  );
};

export default Hours;
