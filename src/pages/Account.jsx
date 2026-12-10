import {
    Alert,
    AlertTitle,
    Box,
    Button,
    CircularProgress,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormLabel,
    TextField,
    Typography
} from '@mui/material';
import { useAccount } from '../hooks/useAccount.js';
import { Link as AppLink } from '../components/Link.jsx';
import Navbar from '../components/Navbar.jsx';

export default function Account() {
    const { account, cargando, error, mensajeError,success, updateAccount, closeAlert } = useAccount();

    return (
        <>
            <Navbar />
            <Container className="page-container">
                <Box sx={{ mb: 3 }}>
                    <Typography component="h1" className="page-heading">Account settings</Typography>
                    <Typography className="page-subheading">Update the details associated with your account.</Typography>
                </Box>
                <Box className="surface" sx={{ maxWidth: 640 }}>
                    <Box className="surface__header">
                        <Typography className="section-title">Personal details</Typography>
                        <Typography className="section-caption">Keep your account information up to date.</Typography>
                    </Box>
                    <Box className="surface__body">
                        {cargando && !account ? (
                            <Box className="loading-state" role="status">
                                <CircularProgress size={20} />
                                <span>Loading your account…</span>
                            </Box>
                        ) : account ? (
                            <Box component="form" onSubmit={updateAccount} className="form-stack">
                                <FormControl>
                                    <FormLabel htmlFor="username">username</FormLabel>
                                    <TextField
                                        autoComplete="username"
                                        name="username"
                                        required
                                        fullWidth
                                        disabled
                                        id="username"
                                        defaultValue={account.username || ''}
                                        size="small"
                                    />
                                </FormControl>
                                <FormControl>
                                    <FormLabel htmlFor="name">Name</FormLabel>
                                    <TextField
                                        autoComplete="name"
                                        name="name"
                                        required
                                        fullWidth
                                        id="name"
                                        defaultValue={account.name || ''}
                                        size="small"
                                    />
                                </FormControl>
                                <FormControl>
                                    <FormLabel htmlFor="email">Email</FormLabel>
                                    <TextField
                                        autoComplete="email"
                                        name="email"
                                        required
                                        type="email"
                                        fullWidth
                                        id="email"
                                        defaultValue={account.email || ''}
                                        size="small"
                                    />
                                </FormControl>
                                <FormControl>
                                    <FormLabel htmlFor="password">New password</FormLabel>
                                    <TextField
                                        autoComplete="new-password"
                                        name="password"
                                        type="password"
                                        fullWidth
                                        id="password"
                                        placeholder="Leave blank to keep your current password"
                                        size="small"
                                    />
                                </FormControl>
                                <FormControl>
                                    <FormLabel htmlFor="confirmPassword">Confirm new password</FormLabel>
                                    <TextField
                                        autoComplete="new-password"
                                        name="confirmPassword"
                                        type="password"
                                        fullWidth
                                        id="confirmPassword"
                                        placeholder="Confirm your new password"
                                        size="small"
                                    />
                                </FormControl>
                                <Button type="submit" variant="contained" className="primary-button" fullWidth disabled={cargando}>
                                    {cargando ? 'Saving changes…' : 'Save changes'}
                                </Button>
                            </Box>
                        ) : (
                            <Alert severity="error">
                                <AlertTitle>Unable to load account</AlertTitle>
                                {mensajeError} <AppLink to="/Login">Log in</AppLink>
                            </Alert>
                        )}
                    </Box>
                </Box>
                <Dialog
                    open={error}
                    onClose={closeAlert}
                    aria-labelledby="account-error-title"
                    aria-describedby="account-error-description"
                >
                    <DialogTitle id="account-error-title">Unable to save account changes</DialogTitle>
                    <DialogContent>
                        <Alert severity="error" sx={{ mt: 1 }}>
                            <AlertTitle>Error</AlertTitle>
                            <span id="account-error-description">{mensajeError}</span>
                        </Alert>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={closeAlert} variant="contained" color="error" autoFocus>Close</Button>
                    </DialogActions>
                </Dialog>
                <Dialog
                    open={success}
                    onClose={closeAlert}
                    aria-labelledby="account-success-title"
                    aria-describedby="account-success-description"
                >
                    <DialogTitle id="account-success-title">Account changes saved</DialogTitle>
                    <DialogContent>
                        <Alert severity="success" sx={{ mt: 1 }}>
                            <AlertTitle>Success</AlertTitle>
                            <span id="account-success-description">Your account changes have been saved successfully.</span>
                        </Alert>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={closeAlert} variant="contained" color="green" autoFocus>Close</Button>
                    </DialogActions>
                </Dialog>
            </Container>
        </>
    );
}
