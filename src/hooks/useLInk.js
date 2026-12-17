import {useState} from 'react';
import {getResetLink} from '../services/messages.js'

export function useLink(){
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(false);
    const [mensajeError, setMensajeError] = useState('');

    const getLink = async (event)=>{
        setCargando(true);
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const username = data.get('username');
        if(!username){
            setError(true);
            setMensajeError('Please enter a valid username.');
            setCargando(false);
            return;
        }
        const result = await getResetLink(username);
        if(result === 404){
            setError(true);
            setMensajeError('No account found with that username.');
            setCargando(false);
            return;
        }else if(result === 500 || result?.status === 500){
            setError(true);
            setMensajeError('Server error while requesting reset link. Try again later.');
            setCargando(false);
            return;
        }
        setCargando(false);
        window.location.href = '/Login'
        return;
    }
    const closeAlert = () => {
        setError(false);
        setMensajeError('');
    }

    return { cargando, error, mensajeError, getLink, closeAlert };
}