import {
    Alert,
    AlertTitle,
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormLabel,
    TextField,
    Typography
} from '@mui/material';
import { useReset } from '../hooks/useReset.js';
import { Link as AppLink } from '../components/Link.jsx';

function ResetForm({ token }) {
    const { cargando, error, mensajeError, reset, closeAlert } = useReset({ token });

    return (
        <Box className="auth-page">
            <Box className="auth-card surface">
                <Box className="auth-card__brand">
                    <span className="brand__mark" aria-hidden="true">T</span>
                    <span>TSTChat</span>
                </Box>
                <Typography component="h1" className="auth-card__heading">Choose a new password</Typography>
                <Typography className="auth-card__description">Enter and confirm your new password to secure your account.</Typography>
                <Box component="form" onSubmit={reset} className="form-stack">
                    <FormControl>
                        <FormLabel htmlFor="password">New password</FormLabel>
                        <TextField
                            autoComplete="new-password"
                            name="password"
                            required
                            type="password"
                            fullWidth
                            id="password"
                            placeholder="Enter a new password"
                            size="small"
                        />
                    </FormControl>
                    <FormControl>
                        <FormLabel htmlFor="confirmPassword">Confirm new password</FormLabel>
                        <TextField
                            autoComplete="new-password"
                            name="confirmPassword"
                            required
                            type="password"
                            fullWidth
                            id="confirmPassword"
                            placeholder="Confirm your new password"
                            size="small"
                        />
                    </FormControl>
                    <Button type="submit" variant="contained" className="primary-button" fullWidth disabled={cargando}>
                        {cargando ? 'Updating password…' : 'Update password'}
                    </Button>
                </Box>
                <Box className="auth-card__footer">
                    Back to
                    <AppLink to="/Login">log in</AppLink>
                </Box>
                <Dialog
                    open={error}
                    onClose={closeAlert}
                    aria-labelledby="error-dialog-title"
                    aria-describedby="error-dialog-description"
                >
                    <DialogTitle id="error-dialog-title">An error occurred</DialogTitle>
                    <DialogContent>
                        <Alert severity="error" sx={{ mt: 1 }}>
                            <AlertTitle>Error</AlertTitle>
                            <span id="error-dialog-description">{mensajeError}</span>
                        </Alert>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={closeAlert} variant="contained" color="error" autoFocus>Close</Button>
                    </DialogActions>
                </Dialog>
            </Box>
        </Box>
    );
}

export default function Reset({ routeParams }) {
    const token = routeParams?.token || new URLSearchParams(window.location.search).get('token');
    return <ResetForm token={token} />;
}
