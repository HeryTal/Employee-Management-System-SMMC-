import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  Button,
  Stack,
  TableCell,
  TableRow,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableBody,
  TextField,
  MenuItem,
  Grid,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  AppBar,
  Toolbar,
  IconButton,
  InputAdornment,
  Typography,
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Cancel as CancelIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import axios from "axios";
import "./Absent.css";

const currencies = [
  { value: "Maladie", label: "Maladie" },
  { value: "congé", label: "congé" },
];

const FormPage = ({ onClose, onCongeAdded }) => {
  const [textId, setId] = useState("");
  const [textName, setName] = useState("");
  const [textDepartment, setDepartment] = useState("");
  const [currency, setCurrency] = useState("congé");

  const uploadConge = async (handleCloseForm) => {
    const data = {
      ID: textId,
      Name: textName,
      Department: textDepartment,
      Type: currency,
    };

    try {
      const response = await axios.post("http://localhost:8000/api/congés", data);
      if (response) {
        console.log(response);
        onCongeAdded(data);
      }
      handleCloseForm();
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await uploadConge(onClose);
  };

  return (
    <form>
      <DialogTitle>Veuillez remplir le formulaire</DialogTitle>
      <DialogContent>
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
          <Grid item xs={12}>
            <TextField
              id="outlined-basic"
              label="Department"
              variant="outlined"
              onChange={(e) => setDepartment(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              id="outlined-select-currency"
              select
              label="Select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              helperText="congé ou maladie"
              variant="outlined"
              fullWidth
            >
              {currencies.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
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
      </DialogActions>
    </form>
  );
};

FormPage.propTypes = {
  onClose: PropTypes.func.isRequired,
  onCongeAdded: PropTypes.func.isRequired,
};

const Conge = () => {
  const [showForm, setShowForm] = useState(false);
  const [congesData, setCongesData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const getConges = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/congés");
      const data = await res.json();
      setCongesData(data.congé);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getConges();
  }, []);

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleCongeAdded = (newConge) => {
    setCongesData([...congesData, newConge]);
  };

  const handleDeleteConge = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/congés/${id}`);
      setCongesData(congesData.filter((conge) => conge.ID !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const filteredConges = congesData.filter(
    (conge) =>
      conge.Name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conge.Department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <AppBar position="static" style={{ marginBottom: "20px" }}>
        <Toolbar>
          <Typography variant="h6" style={{ flexGrow: 1 }}>
            Absences
          </Typography>
          <TextField
            variant="outlined"
            placeholder="Rechercher..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Toolbar>
      </AppBar>

      <Button
        variant="contained"
        color="primary"
        startIcon={<AddIcon />}
        onClick={() => setShowForm(true)}
        style={{ marginBottom: "20px" }}
      >
        Ajouter un congé
      </Button>

      <Dialog open={showForm} onClose={handleCloseForm} maxWidth="sm" fullWidth>
        <FormPage onClose={handleCloseForm} onCongeAdded={handleCongeAdded} />
      </Dialog>

      <TableContainer component={Paper}>
        <Table>
          <TableHead style={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredConges.map((conge) => (
              <TableRow key={conge.ID}>
                <TableCell style={{color:"#b02205"}}>{conge.ID}</TableCell>
                <TableCell>{conge.Name}</TableCell>
                <TableCell style={{color:"#05b01f"}}>{conge.Department}</TableCell>
                <TableCell>{conge.Type}</TableCell>
                <TableCell>
                  <Button
                    style={{color:"#f62e0a", borderColor:"#f62e0a"}}
                    variant="outlined"
                    color="secondary"
                    startIcon={<DeleteIcon />}
                    onClick={() => handleDeleteConge(conge.ID)}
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

export default Conge;
