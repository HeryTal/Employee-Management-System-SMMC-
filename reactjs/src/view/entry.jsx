import { useState, useEffect } from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import Stack from "@mui/material/Stack";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import TableContainer from "@mui/material/TableContainer";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import DeleteIcon from "@mui/icons-material/Delete";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import CancelIcon from "@mui/icons-material/Cancel";
import PropTypes from "prop-types";
import CircularProgress from "@mui/material/CircularProgress";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import "./entry.css";
import React from 'react';
import NavBar from './NavBar';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: '#f0f8ff', // Alice Blue pour le fond du modal
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const FormPage = ({ onClose, onEntryAdded }) => {
  const [textId, setId] = useState("");
  const [textName, setName] = useState("");
  const [textDepartment, setDepartment] = useState("");
  const [textEntryTime, setEntryTime] = useState(new Date());

  const uploadEntry = async (handleCloseForm) => {
    const data = {
      ID: textId,
      Name: textName,
      Department: textDepartment,
      EntryTime: textEntryTime,
    };

    try {
      const response = await axios.post("http://localhost:8000/api/entry", data);
      if (response) {
        console.log(response);
        onEntryAdded(data);
      }
      handleCloseForm();
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await uploadEntry(onClose);
  };

  return (
    <form>
      <h4>Remplir les informations</h4>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <TextField
            id="outlined-basic"
            label="ID"
            variant="outlined"
            onChange={(e) => setId(e.target.value)}
            fullWidth
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            id="outlined-basic"
            label="Name"
            variant="outlined"
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            id="outlined-basic"
            label="Department"
            variant="outlined"
            onChange={(e) => setDepartment(e.target.value)}
            fullWidth
          />
        </Grid>
        <Grid item xs={6}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DateTimePicker
              label="Entry Time"
              value={textEntryTime}
              onChange={(newValue) => setEntryTime(newValue)}
              renderInput={(params) => <TextField {...params} fullWidth />}
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12}>
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button
              variant="outlined"
              startIcon={<CancelIcon />}
              style={{ color: "red", borderColor: "red" }}
              onClick={onClose}
            >
              Annuler
            </Button>
            <Button
              variant="contained"
              endIcon={<AddIcon />}
              style={{ backgroundColor: "green", color: "white" }}
              onClick={handleSubmit}
            >
              Ajouter
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </form>
  );
};

FormPage.propTypes = {
  onClose: PropTypes.func.isRequired,
  onEntryAdded: PropTypes.func.isRequired,
};

const Entry = () => {
  const [showForm, setShowForm] = useState(false);
  const [entriesData, setEntriesData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getEntries = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/entry");
      const data = await res.json();
      if (data && Array.isArray(data.entries)) {
        setEntriesData(data.entries);
      } else if (Array.isArray(data)) {
        setEntriesData(data);
      } else {
        console.error('Data format is not expected');
        setEntriesData([]);
      }
    } catch (error) {
      console.error(error);
      setEntriesData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getEntries();
  }, []);

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleEntryAdded = (newEntry) => {
    setEntriesData((prevEntries) => [...prevEntries, newEntry]);
  };

  const handleDeleteEntry = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/entry/${id}`);
      setEntriesData((prevEntries) => prevEntries.filter((entry) => entry.ID !== id));
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <div className="entry-container">
      <NavBar />
      <Button
        variant="contained"
        color="primary"
        startIcon={<AddIcon />}
        onClick={() => setShowForm(true)}
      >
        Ajouter une entrée
      </Button>

      <Modal
        open={showForm}
        onClose={handleCloseForm}
        aria-labelledby="simple-modal-title"
        aria-describedby="simple-modal-description"
      >
        <Box sx={style} className="modal-container">
          <FormPage onClose={handleCloseForm} onEntryAdded={handleEntryAdded} />
        </Box>
      </Modal>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Entry Time</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {entriesData.map((entry) => (
              <TableRow key={entry.ID}>
                <TableCell className="table-cell-id" style={{color:"#b02205"}}>{entry.ID}</TableCell>
                <TableCell>{entry.Name}</TableCell>
                <TableCell style={{color:"#0531b0"}}>{entry.Department}</TableCell>
                <TableCell className="table-cell-entry-time" style={{color:"#05b01f"}}>
                  {new Date(entry.EntryTime).toLocaleString()}
                </TableCell>
                <TableCell>
                  <Button
                    className="delete-button"
                    style={{color:"#f62e0a", borderColor:"#f62e0a"}}

                    variant="outlined"
                    startIcon={<DeleteIcon />}
                    onClick={() => handleDeleteEntry(entry.ID)}
                  >
                    Supprimer
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Entry;
