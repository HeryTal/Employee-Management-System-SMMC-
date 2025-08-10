import './employee.css';
import React, { Component } from 'react';
import axios from "axios";
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';

import { FaSearch } from 'react-icons/fa';
import { RiSearchLine } from 'react-icons/ri';
// Assurez-vous d'importer la bonne icône

class Employee extends Component {
    state = {
        employees: [],
        loading: true,
        page: 0,
        rowsPerPage: 10,
        searchInput: '', // Ajout de l'état pour le champ de recherche
    }

    async componentDidMount() {
        try {
            const res = await axios.get('http://localhost:8000/api/employees');
            if (res.data.status === 200) {
                this.setState({
                    employees: res.data.employee,
                    loading: false,
                });
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            this.setState({ loading: false });
        }
    }

    handleChangePage = (event, newPage) => {
        this.setState({ page: newPage });
    };

    handleChangeRowsPerPage = (event) => {
        this.setState({ rowsPerPage: +event.target.value, page: 0 });
    };

    handleSearchInputChange = (event) => {
        this.setState({ searchInput: event.target.value }); // Met à jour l'état du champ de recherche
    };

    render() {
        const { employees, loading, page, rowsPerPage, searchInput } = this.state;

        const filteredEmployees = employees.filter((employee) =>
            employee.ID.toLowerCase().includes(searchInput.toLowerCase()) // Filtrer les employés selon l'ID
        );

        return (
            <Paper sx={{ width: '100%', overflow: 'hidden' }}>
                <div style={{ display: 'flex', alignItems: 'center', padding: '10px' }}>
                    <FaSearch />
                    <TextField
                        label="Search by ID"
                        variant="outlined"
                        value={searchInput}
                        onChange={this.handleSearchInputChange}
                        style={{ marginLeft: '10px' }}
                    />
                </div>
                <TableContainer sx={{ maxHeight: 440 }}>
                    <Table stickyHeader aria-label="sticky table">
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>NAME</TableCell>
                                <TableCell>DEPARTMENT</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={3}>
                                        <h2>Loading...</h2>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                employees
                                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    .map((employee) => (
                                        <TableRow hover role="checkbox" tabIndex={-1} key={employee.ID}>
                                            <TableCell>{employee.ID}</TableCell>
                                            <TableCell>{employee.Name}</TableCell>
                                            <TableCell>{employee.Department}</TableCell>
                                        </TableRow>
                                    ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
                <TablePagination
                    rowsPerPageOptions={[10, 25, 100]}
                    component="div"
                    count={employees.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={this.handleChangePage}
                    onRowsPerPageChange={this.handleChangeRowsPerPage}
                />
            </Paper>
        );
    }
}

export default Employee;
