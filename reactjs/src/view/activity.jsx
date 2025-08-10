import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/themes/light.css';
import { useState, useEffect } from 'react';
import Clock from 'react-clock';
import 'react-clock/dist/Clock.css';
import axios from 'axios';

const images = [
    {
        icon: <MeetingRoomIcon fontSize="large" />,
        title: '',
        width: '50%',
    },
    {
        icon: <ExitToAppIcon fontSize="large" />,
        title: '',
        width: '50%',
    },
];

const ImageButton = styled(ButtonBase)(({ theme, exit }) => ({
    position: 'relative',
    height: 200,
    [theme.breakpoints.down('sm')]: {
        width: '100% !important',
        height: 100,
    },
    backgroundColor: exit ? '#BD3100' : '#8BA503',
    '&:hover, &.Mui-focusVisible': {
        zIndex: 1,
        '& .MuiImageBackdrop-root': {
            opacity: 0.15,
        },
        '& .MuiImageMarked-root': {
            opacity: 0,
        },
        '& .MuiTypography-root': {
            border: `4px solid ${exit ? '#BD3100' : '#8BA503'}`,
        },
        backgroundColor: exit ? '#ff3333' : '#8BA503',
    },
}));

const ImageSrc = styled('span')({
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center 40%',
});

const Image = styled('span')(({ theme }) => ({
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.common.white,
}));

const ImageBackdrop = styled('span')(({ theme }) => ({
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: theme.palette.common.black,
    opacity: 0.4,
    transition: theme.transitions.create('opacity'),
}));

const ImageMarked = styled('span')(({ theme }) => ({
    height: 3,
    width: 18,
    backgroundColor: theme.palette.common.white,
    position: 'absolute',
    bottom: -2,
    left: 'calc(50% - 9px)',
    transition: theme.transitions.create('opacity'),
}));

const ModalContent = styled(Box)(({ theme }) => ({
    position: 'absolute',
    width: '80%',
    maxHeight: '80vh',
    backgroundColor: 'white',
    boxShadow: theme.shadows[5],
    padding: theme.spacing(4),
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    borderRadius: '15px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    border: `1px solid ${theme.palette.grey[300]}`,
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
    '& .MuiInputLabel-root': {
        color: theme.palette.text.secondary,
    },
    '& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.grey[400],
    },
    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.grey[600],
    },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.primary.main,
    },
}));

const StyledButton = styled(Button)(({ theme }) => ({
    backgroundColor: '#8BA503',
    '&:hover': {
        backgroundColor: '#689f38',
    },
    color: theme.palette.common.white,
}));

const ClockContainer = styled(Box)({
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: '50%',
    padding: '5px',
});

export default function ButtonBases() {
    const [isEntranceModalOpen, setIsEntranceModalOpen] = useState(false);
    const [isExitModalOpen, setIsExitModalOpen] = useState(false);
    const [entryId, setEntryId] = useState('');
    const [entryName, setEntryName] = useState('');
    const [selectedTime, setSelectedTime] = useState(null);
    const [seconds, setSeconds] = useState(0);
    const [formData, setFormData] = useState([]);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setSeconds((prevSeconds) => prevSeconds + 1);
        }, 1000);

        fetchData();
        return () => clearInterval(intervalId);
    }, []);

    const handleEntranceModalOpen = () => setIsEntranceModalOpen(true);
    const handleEntranceModalClose = () => setIsEntranceModalOpen(false);

    const handleExitModalOpen = async () => {
        await fetchData();
        setIsExitModalOpen(true);
    };

    const handleExitModalClose = () => setIsExitModalOpen(false);

    const fetchData = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/entry');
            if (response.status === 200) {
                setFormData(response.data);
            }
        } catch (error) {
            console.error('Failed to fetch data:', error);
        }
    };

    const handleSave = async () => {
        const entryData = {
            ID: entryId,
            Name: entryName,
            Time: selectedTime ? selectedTime.toLocaleTimeString('en-GB') : ''
        };

        console.log('Saving entry:', entryData);

        try {
            const response = await axios.post('http://localhost:8000/api/entry', entryData);
            if (response.status === 201) {
                console.log('Entry saved successfully:', response.data);
                setEntryId('');
                setEntryName('');
                setSelectedTime(null);
                setIsEntranceModalOpen(false);
                await fetchData();
            }
        } catch (error) {
            if (error.response) {
                console.error('Error response data:', error.response.data);
                console.error('Error response status:', error.response.status);
                console.error('Error response headers:', error.response.headers);
            } else if (error.request) {
                console.error('Error request:', error.request);
            } else {
                console.error('Error message:', error.message);
            }
            console.error('Error config');
        }
    };

    const handleExit = async (id) => {
        try {
            const response = await axios.delete(`http://localhost:8000/api/entry/${id}`);
            if (response.status === 200) {
                const deletedEntry = formData.find(entry => entry.ID === id);
                await saveToSorties(deletedEntry);
                const updatedFormData = formData.filter(entry => entry.ID !== id);
                setFormData(updatedFormData);
                console.log('Entry deleted and saved to sorties successfully:', response.data);

                // Calculate duration and log it to the console
                if (deletedEntry.Time && deletedEntry.exitTime) {
                    const duration = calculateTimeDifference(deletedEntry.Time, deletedEntry.exitTime);
                    console.log(`Duration for ID ${deletedEntry.ID}: ${duration}`);
                }
            }
        } catch (error) {
            console.error('Failed to delete entry:', error);
        }
    };


    const saveToSorties = async (entryData) => {
        try {
            const response = await axios.post('http://localhost:8000/api/sorties', entryData);
            if (response.status === 201) {
                console.log('Entry data saved to sorties successfully:', response.data);
            } else {
                console.error('Failed to save entry data to sorties:', response.status);
            }
        } catch (error) {
            console.error('Error saving entry data to sorties:', error);
        }
    };

    const calculateTimeDifference = (entryTime, exitTime) => {
        const entryDate = new Date(entryTime);
        const exitDate = new Date(exitTime);
        const diffTime = Math.abs(exitDate - entryDate);
        const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
        const diffMinutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
        const diffSeconds = Math.floor((diffTime % (1000 * 60)) / 1000);
        return `${diffHours}h ${diffMinutes}m ${diffSeconds}s`;
    };


    return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', minWidth: 300, width: '100%' }}>
            {images.map((image, index) => (
                <React.Fragment key={index}>
                    <ImageButton
                        exit={index === 1}
                        focusRipple
                        style={{ width: image.width }}
                        onClick={index === 0 ? handleEntranceModalOpen : handleExitModalOpen}
                    >
                        <ImageSrc />
                        <ImageBackdrop className="MuiImageBackdrop-root" />
                        <Image>
                            <Typography
                                component="span"
                                variant="subtitle1"
                                color="inherit"
                                sx={{
                                    position: 'relative',
                                    p: 4,
                                    pt: 2,
                                    pb: (theme) => `calc(${theme.spacing(1)} + 6px)`,
                                }}
                            >
                                {image.icon}
                                {image.title}
                                <ImageMarked className="MuiImageMarked-root" />
                            </Typography>
                        </Image>
                    </ImageButton>
                    {index === 0 && (
                        <ClockContainer>
                            <Clock
                                value={new Date(0, 0, 0, 0, 0, seconds)}
                                renderSecondHand={true}
                                className="clock-style"
                            />
                        </ClockContainer>
                    )}
                    <Modal
                        open={isEntranceModalOpen && index === 0}
                        onClose={handleEntranceModalClose}
                        aria-labelledby="modal-modal-title"
                        aria-describedby="modal-modal-description"
                    >
                        <ModalContent>
                            <Typography id="modal-modal-title" variant="h6" component="h2">
                                Enregistrer l'entrée
                            </Typography>
                            <StyledTextField
                                label="ID"
                                fullWidth
                                variant="outlined"
                                value={entryId}
                                onChange={(e) => setEntryId(e.target.value)}
                            />
                            <StyledTextField
                                label="Nom"
                                fullWidth
                                variant="outlined"
                                value={entryName}
                                onChange={(e) => setEntryName(e.target.value)}
                            />
                            <div className="timepicker-container">
                                <label className="timepicker-label roboto-font">Choisir l&apos;heure:</label>
                                <br />
                                <Flatpickr
                                    value={selectedTime}
                                    options={{
                                        enableTime: true,
                                        enableSeconds: true,
                                        noCalendar: false,
                                        dateFormat: "Y-m-d H:i:S",
                                    }}
                                    onChange={(date) => setSelectedTime(date[0])}
                                    className="timepicker-input"
                                />
                            </div>
                            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                                <StyledButton variant="contained" onClick={handleSave}>
                                    Save
                                </StyledButton>
                                <Button variant="outlined" color="error" onClick={handleEntranceModalClose}>
                                    Exit
                                </Button>
                            </Stack>
                        </ModalContent>
                    </Modal>
                    <Modal
                        open={isExitModalOpen && index === 1}
                        onClose={handleExitModalClose}
                        aria-labelledby="modal-modal-title"
                        aria-describedby="modal-modal-description"
                    >
                        <ModalContent>
                            <Typography id="modal-modal-title" variant="h6" component="h2">
                                Contenu de la page modale de sortie
                            </Typography>
                            <div>
                                <h2>Données sauvegardées :</h2>
                                <table>
                                    <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Nom</th>
                                        <th>Heure d&apos;entrée</th>
                                        <th>Date et heure de sortie</th>
                                        <th>Action</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {formData.map((data, index) => (
                                        <tr key={index}>
                                            <td>{data.ID}</td>
                                            <td>{data.Name}</td>
                                            <td>{data.Time}</td>
                                            <td>
                                                <Flatpickr
                                                    value={data.exitTime ? new Date(data.exitTime) : new Date()}
                                                    options={{
                                                        enableTime: true,
                                                        enableSeconds: true,
                                                        noCalendar: false,
                                                        dateFormat: "H:i:S",
                                                    }}
                                                    onChange={(date) => {
                                                        const updatedData = formData.map((item, i) =>
                                                            i === index ? { ...item, exitTime: date[0] } : item
                                                        );
                                                        setFormData(updatedData);
                                                        if (data.Time) {
                                                            const duration = calculateTimeDifference(data.Time, date[0]);
                                                            console.log(`Duration for ID ${data.ID}: ${duration}`);
                                                        }
                                                    }}
                                                />
                                            </td>
                                            <td>
                                                <Button
                                                    variant="contained"
                                                    color="secondary"
                                                    onClick={() => handleExit(data.ID)}
                                                >
                                                    Sortie
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                            <StyledButton variant="contained" onClick={handleExitModalClose}>
                                Fermer
                            </StyledButton>
                        </ModalContent>
                    </Modal>
                </React.Fragment>
            ))}
        </Box>
    );
}
