import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';

class Stat extends React.Component {
    render() {
        const { totalEntries, totalExits, data } = this.props;
        return (
            <Box sx={{ p: 2, backgroundColor: '#f5f5f5', borderRadius: '10px', textAlign: 'center', marginBottom: '20px' }}>
                <Typography variant="h6">Statistics</Typography>
                <Typography variant="body1">Total Entries: {totalEntries}</Typography>
                <Typography variant="body1">Total Exits: {totalExits}</Typography>
                <Box sx={{ overflowX: 'auto' }}>
                    <table>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Department</th>
                            <th>Nombre d&apos;heure de travail</th>
                        </tr>
                        </thead>
                        <tbody>
                        {data && data.map((item, index) => (
                            <tr key={index}>
                                <td>{item.ID}</td>
                                <td>{item.Name}</td>
                                <td>{item.Time}</td>
                            </tr>
                        ))}
                        </tbody>

                    </table>
                </Box>
            </Box>
        );
    }
}

Stat.propTypes = {
    totalEntries: PropTypes.number.isRequired,
    totalExits: PropTypes.number.isRequired,
    data: PropTypes.arrayOf(
        PropTypes.shape({
            ID: PropTypes.number.isRequired,
            Name: PropTypes.string.isRequired,
            Time: PropTypes.string.isRequired,
        })
    ).isRequired,
};

export default Stat;

