import {useState, useEffect} from 'react';
import {getAccount, changeAccountDetails} from '../services/messages.js'

export function useAccount(){
    const [account, setAccount] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(false);
    const [mensajeError, setMensajeError] = useState('');

    useEffect(() => {
        const fetchAccount = async () => {
            const result = await getAccount();
            setAccount(result);
        };
        fetchAccount();
    }, []);

    const updateAccount = async (event)=>{
        setCargando(true);
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const name = data.get('name');
        const email = data.get('email');
        const password = data.get('password'); 
        const result = await changeAccountDetails({name, email, password});
        if(result === 500){
            setError(true);
            setMensajeError('Server error while updating account. Try again later.');
            setCargando(false);
            return;
        }
        setAccount((prevAccount)=>({...prevAccount, name, email, password}));
        setCargando(false);
        return;
    }
    return { account, setAccount, cargando, error, mensajeError, updateAccount };
}