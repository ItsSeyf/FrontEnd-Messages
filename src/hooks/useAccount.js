import { useState, useEffect } from 'react';
import { getAccountDetails, changeAccountDetails } from '../services/messages.js'

export function useAccount() {
    const [account, setAccount] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);
    const [mensajeError, setMensajeError] = useState('');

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

    return { account, setAccount, success, cargando, error, mensajeError, updateAccount, closeAlert };
}