import {useState, useEffect} from 'react';
import {getAccountDetails, changeAccountDetails} from '../services/messages.js'

export function useAccount(){
    const [account, setAccount] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(false);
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
            setAccount(result);
            setCargando(false);
        };
        fetchAccount();
    }, []);

    const updateAccount = async (event)=>{
        event.preventDefault();
        setCargando(true);
        const form = event.currentTarget;
        const data = new FormData(form);
        const username = data.get('username');
        const name = data.get('name');
        const email = data.get('email');
        const password = data.get('password') || null;
        const result = await changeAccountDetails({name, email, password});
        if(result === 500 || result?.status === 500){
            setError(true);
            setMensajeError('Server error while updating account. Try again later.');
            setCargando(false);
            return;
        }
        setAccount({username, name, email})
        setCargando(false);
        return;
    }
    const closeAlert = () => {
        setError(false);
        setMensajeError('');
    }

    return { account, setAccount, cargando, error, mensajeError, updateAccount, closeAlert };
}