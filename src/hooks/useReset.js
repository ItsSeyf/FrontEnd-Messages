import {useEffect, useState} from 'react';
import {resetPassword} from '../services/messages.js'

export function useReset({token}){
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(false);
    const [mensajeError, setMensajeError] = useState('');

    useEffect(() => {
        if (!token) window.location.href = '/Login';
    }, [token]);
    
    const reset = async (event)=>{
        event.preventDefault();
        if (!token) return;
        setCargando(true);
        const form = event.currentTarget;
        const data = new FormData(form);
        const password = data.get('password');
        const confirmPassword = data.get('confirmPassword');
        if(password !== confirmPassword){
            setError(true);
            setMensajeError('Passwords do not match');
            setCargando(false);
            return;
        }
        const result = await resetPassword({password, token});
        if(result === 400 || result?.status === 400){
            setError(true);
            setMensajeError('Invalid data. Please check your inputs.');
            setCargando(false);
            return;
        }
        if(result === 500 || result?.status === 500){
            setError(true);
            setMensajeError('Server error while resetting password. Try again later.');
            setCargando(false);
            return;
        }
        setCargando(false);
        form.reset();
        window.location.href = '/Login'
        return;
    }
    const closeAlert = () => {
        setError(false);
        setMensajeError('');
    }

    return { cargando, error, mensajeError, reset, closeAlert };
}