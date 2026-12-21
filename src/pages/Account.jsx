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
    const {
        account,
        cargando,
        error,
        mensajeError,
        success,
        updateAccount,
        closeAlert,
        twoFactorOpen,
        twoFactorSetup,
        twoFactorLoading,
        twoFactorVerifying,
        twoFactorError,
        twoFactorVerified,
        openTwoFactor,
        verifyTwoFactor,
        closeTwoFactor,
        deletewarning, setDeletewarning,
        deletetwo
    } = useAccount();
    const setupData = twoFactorSetup?.data ?? twoFactorSetup;
    const qrCode = setupData?.qr ?? setupData?.qrCode ?? setupData?.qrcode ?? setupData?.qr_code;
    const qrSource = typeof qrCode === 'string'
        ? qrCode.startsWith('data:image/') || qrCode.startsWith('http')
            ? qrCode
            : `data:image/png;base64,${qrCode}`
        : null;
    const secret = setupData?.secret ?? setupData?.twoFactorSecret ?? setupData?.key;
    const twoFactorEnabled = account?.fa === 1;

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
                <Box className="surface" sx={{ maxWidth: 640, mt: 3 }}>
                    <Box className="surface__header">
                        <Typography className="section-title">Two-factor authentication</Typography>
                        <Typography className="section-caption">
                            Add an extra layer of security to your account.
                        </Typography>
                    </Box>
                    <Box className= "surface__body">
                        <Button
                            variant="contained"
                            className={!twoFactorEnabled && 'primary-button'}
                            sx={twoFactorEnabled && {backgroundColor: '#dc2626', color: '#f8fafc'}}
                            onClick={!twoFactorEnabled? openTwoFactor: ()=>setDeletewarning(true)}
                            disabled={!account}
                        >
                            {twoFactorEnabled ? 'Delete 2FA' : 'Set up two-factor authentication'}
                        </Button>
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
                 <Dialog
                    open={deletewarning}
                    onClose={()=>setDeletewarning(false)}
                    aria-labelledby="account-error-title"
                    aria-describedby="account-error-description"
                >
                    <DialogTitle id="account-error-title">Do you wan't to delete your 2FA?</DialogTitle>
                    <DialogContent>
                        <Alert severity="error" sx={{ mt: 1 }}>
                            <AlertTitle>Are you sure?</AlertTitle>
                            <span id="account-error-description">Select Yes or No</span>
                        </Alert>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={deletetwo} variant="contained" color="green" autoFocus>Yes</Button>
                        <Button onClick={()=>setDeletewarning(false)} variant="contained" color="error" autoFocus>No</Button>
                    </DialogActions>
                </Dialog>
                <Dialog
                    open={success}
                    onClose={closeAlert}
                    aria-labelledby="account-success-title"
                    aria-describedby="account-success-description"
                ></Dialog>
                <Dialog
                    open={twoFactorOpen}
                    onClose={closeTwoFactor}
                    aria-labelledby="two-factor-setup-title"
                    fullWidth
                    maxWidth="sm"
                >
                    <DialogTitle id="two-factor-setup-title">Set up two-factor authentication</DialogTitle>
                    <DialogContent>
                        {twoFactorLoading ? (
                            <Box className="loading-state" role="status">
                                <CircularProgress size={20} />
                                <span>Preparing your authenticator setup…</span>
                            </Box>
                        ) : twoFactorVerified ? (
                            <Alert severity="success" sx={{ mt: 1 }}>
                                <AlertTitle>Two-factor authentication enabled</AlertTitle>
                                Your verification code was confirmed successfully.
                            </Alert>
                        ) : (
                            <>
                                <Typography sx={{ mb: 2 }}>
                                    Scan this QR code with your authenticator app. If you cannot scan it, enter the secret key manually.
                                </Typography>
                                {qrSource && (
                                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                                        <Box
                                            component="img"
                                            src={qrSource}
                                            alt="Two-factor authentication setup QR code"
                                            sx={{ width: 200, height: 200, objectFit: 'contain' }}
                                        />
                                    </Box>
                                )}
                                {secret && (
                                    <Box sx={{ mb: 2 }}>
                                        <Typography component="span" sx={{ fontWeight: 600 }}>
                                            Secret key:{' '}
                                        </Typography>
                                        <Typography component="code" sx={{ overflowWrap: 'anywhere' }}>
                                            {secret}
                                        </Typography>
                                    </Box>
                                )}
                                {twoFactorError && (
                                    <Alert severity="error" sx={{ mb: 2 }}>{twoFactorError}</Alert>
                                )}
                                {setupData && (
                                    <Box component="form" id="two-factor-setup-form" onSubmit={verifyTwoFactor}>
                                        <FormControl fullWidth>
                                            <FormLabel htmlFor="account-two-factor-code">Verification code</FormLabel>
                                            <TextField
                                                autoComplete="one-time-code"
                                                name="code"
                                                required
                                                fullWidth
                                                id="account-two-factor-code"
                                                inputProps={{ inputMode: 'numeric', maxLength: 8 }}
                                                size="small"
                                                autoFocus
                                            />
                                        </FormControl>
                                    </Box>
                                )}
                            </>
                        )}
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2 }}>
                        {twoFactorVerified ? (
                            <Button onClick={closeTwoFactor} variant="contained">Done</Button>
                        ) : (
                            <>
                                <Button onClick={closeTwoFactor} disabled={twoFactorVerifying}>Cancel</Button>
                                {setupData && (
                                    <Button
                                        type="submit"
                                        form="two-factor-setup-form"
                                        variant="contained"
                                        disabled={twoFactorVerifying}
                                    >
                                        {twoFactorVerifying ? 'Verifying…' : 'Verify and enable'}
                                    </Button>
                                )}
                            </>
                        )}
                    </DialogActions>
                </Dialog>
            </Container>
        </>
    );
}
