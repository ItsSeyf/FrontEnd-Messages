import { useLink } from '../hooks/useLInk.js';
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
import { Link as AppLink } from '../components/Link.jsx';

export default function LinkPage() {
    const { cargando, error, mensajeError, getLink, closeAlert } = useLink();

    return (
        <Box className="auth-page">
            <Box className="auth-card surface">
                <Box className="auth-card__brand">
                    <span className="brand__mark" aria-hidden="true">T</span>
                    <span>TSTChat</span>
                </Box>
                <Typography component="h1" className="auth-card__heading">Reset your password</Typography>
                <Typography className="auth-card__description">
                    Enter the email address linked to your account and we’ll send you a reset link.
                </Typography>
                <Box component="form" onSubmit={getLink} className="form-stack">
                    <FormControl>
                        <FormLabel htmlFor="reset-email">Email</FormLabel>
                        <TextField
                            autoComplete="email"
                            name="email"
                            required
                            fullWidth
                            id="reset-email"
                            type="email"
                            placeholder="you@example.com"
                            size="small"
                        />
                    </FormControl>
                    <Button type="submit" variant="contained" className="primary-button" fullWidth disabled={cargando}>
                        {cargando ? 'Sending link…' : 'Send reset link'}
                    </Button>
                </Box>
                <Box className="auth-card__footer">
                    Remembered your password?
                    <AppLink to="/Login">Log in</AppLink>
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
