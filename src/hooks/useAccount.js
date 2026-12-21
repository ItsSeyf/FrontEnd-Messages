import { useState, useEffect } from 'react';
import {
    changeAccountDetails,
    enable2fa,
    getAccountDetails,
    verify2fa,
    delete2fa
} from '../services/messages.js'

export function useAccount() {
    const [account, setAccount] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);
    const [mensajeError, setMensajeError] = useState('');
    const [twoFactorOpen, setTwoFactorOpen] = useState(false);
    const [twoFactorSetup, setTwoFactorSetup] = useState(null);
    const [twoFactorLoading, setTwoFactorLoading] = useState(false);
    const [twoFactorVerifying, setTwoFactorVerifying] = useState(false);
    const [twoFactorError, setTwoFactorError] = useState('');
    const [twoFactorVerified, setTwoFactorVerified] = useState(false);
    const [deletewarning, setDeletewarning]=useState(false);

    useEffect(() => {
        const fetchAccount = async () => {
            const result = await getAccountDetails();
            if (result === 404 || result?.status === 404) {
                setError(true);
                setMensajeError('Your account could not be found. Please log in again.');
                setCargando(false);
                return;
            }
            if (result === 500 || result?.status === 500) {
                setError(true);
                setMensajeError('Server error while loading your account. Try again later.');
                setCargando(false);
                return;
            }
            if (result === 401) {
                setCargando(false);
                window.location.href = '/Login'
                return;
            }
            setAccount(result);
            setCargando(false);
        };
        fetchAccount();
    }, []);

    const updateAccount = async (event) => {
        event.preventDefault();
        setCargando(true);
        const form = event.currentTarget;
        const data = new FormData(form);
        const username = data.get('username');
        const name = data.get('name');
        const email = data.get('email');
        const password = data.get('password') || null;
        const confirmPassword = data.get('confirmPassword') || null;
        if (password && password !== confirmPassword) {
            setError(true);
            setMensajeError('Passwords do not match.');
            setCargando(false);
            return;
        }
        const result = await changeAccountDetails({ name, email, newPassword: password });
        if (result === 500 || result?.status === 500) {
            setError(true);
            setMensajeError('Server error while updating account. Try again later.');
            setCargando(false);
            return;
        }
        if (result === 401) {
            setCargando(false);
            form.reset();
            window.location.href = '/Login'
            return;
        }
        setAccount({ username, name, email })
        setCargando(false);
        setSuccess(true);
        return;
    }
    const closeAlert = () => {
        setError(false);
        setSuccess(false);
        setMensajeError('');
    }

    const openTwoFactor = async () => {
        setTwoFactorOpen(true);
        setTwoFactorSetup(null);
        setTwoFactorError('');
        setTwoFactorVerified(false);
        setTwoFactorLoading(true);

        try {
            const result = await enable2fa();
            if (result?.status === 401) {
                setTwoFactorError('Your session has expired. Please log in again.');
                return;
            }
            if (result?.status !== 200) {
                setTwoFactorError('Unable to set up two-factor authentication. Try again later.');
                return;
            }
            setTwoFactorSetup(result.data?.data ?? result.data);
        } catch (setupError) {
            console.error('Error setting up two-factor authentication:', setupError);
            setTwoFactorError('Unable to set up two-factor authentication. Try again later.');
        } finally {
            setTwoFactorLoading(false);
        }
    };
    const deletetwo=async ()=>{
        setCargando(true);
        const result= await delete2fa();
        if(result===500){
            setError(true);
            setCargando(false);
            setMensajeError('Error while deleting your 2FA. Try again later.')
        }
        setAccount((prev)=>({...prev, fa: 0}))
        setDeletewarning(false);
        setCargando(false);
    }

    const verifyTwoFactor = async (event) => {
        event.preventDefault();
        setTwoFactorVerifying(true);
        setTwoFactorError('');
        const token = new FormData(event.currentTarget).get('code');

        try {
            const result = await verify2fa(token);
            if (result?.status === 200) {
                setAccount((prev)=>({...prev, fa: 1}))
                setTwoFactorVerified(true);
                return;
            }
            setTwoFactorError(
                result?.status === 401
                    ? 'The verification code is incorrect. Try again.'
                    : 'Unable to verify the code. Try again later.'
            );
        } catch (verificationError) {
            console.error('Error verifying two-factor code:', verificationError);
            setTwoFactorError('Unable to verify the code. Try again later.');
        } finally {
            setTwoFactorVerifying(false);
        }
    };

    const closeTwoFactor = () => {
        setTwoFactorOpen(false);
        setTwoFactorSetup(null);
        setTwoFactorError('');
        setTwoFactorVerified(false);
    };

    return {
        account,
        setAccount,
        success,
        cargando,
        deletewarning, setDeletewarning,
        error,
        mensajeError,
        updateAccount,
        closeAlert,
        twoFactorOpen,
        twoFactorSetup,
        deletetwo,
        twoFactorLoading,
        twoFactorVerifying,
        twoFactorError,
        twoFactorVerified,
        openTwoFactor,
        verifyTwoFactor,
        closeTwoFactor
    };
}