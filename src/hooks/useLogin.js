import { loginUser, verify2fa } from '../services/messages.js'
import { useState } from "react";

export function useLogin() {
    const [error, setError] = useState(false);
    const [errormessage, setErrorMessage] = useState('');
    const [cargando, setCargando] = useState(false);
    const [twoFactorRequired, setTwoFactorRequired] = useState(false);
    const [twoFactorLoading, setTwoFactorLoading] = useState(false);
    const [twoFactorError, setTwoFactorError] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();
        setCargando(true);
        if (error) {
            setCargando(false);
            return;
        }
        const form = event.currentTarget;
        const data = new FormData(form);
        const username = data.get('user')
        const password = data.get('pass')
        try {
            const respuesta = await loginUser({ username, password });
            if (respuesta?.status === 200) {
                setCargando(false);
                form.reset()
                console.log(respuesta.data.message)
                if (respuesta.data?.message === true) {
                    setTwoFactorRequired(true);
                    return;
                }
                window.location.href = '/'
                return
            } else if (respuesta === 404 || respuesta?.status === 404) {
                setError(true);
                setErrorMessage('The username or password is incorrect.');
                setCargando(false);
                return;
            }else if(respuesta === 403){
                setError(true);
                setErrorMessage('The user is blocked. Login limit attempts reached.')
                setCargando(false);
                return;
            }
            setCargando(false);
            setError(true);
            setErrorMessage('Server error. Try again later.');
        } catch (error) {
            setCargando(false);
            console.error('Error en la solicitud:', error)
            setError(true);
            setErrorMessage('Server error. Try again later.');
        }
    }
    const closeAlert = () => {
        setError(false);
        setErrorMessage('');
    }

    const handleTwoFactorSubmit = async (event) => {
        event.preventDefault();
        setTwoFactorLoading(true);
        setTwoFactorError('');
        const code = new FormData(event.currentTarget).get('code');
        try {
            const result = await verify2fa(code);
            if (result?.status === 200) {
                window.location.href = '/';
                return;
            }
            setTwoFactorError(
                result?.status === 401
                    ? 'The verification code is incorrect. Try again. If you lost the access to your autentication app, contact the support team: contacto@sofisticcode.com'
                    : 'Unable to verify the code. Try again later.'
            );
        } catch (verificationError) {
            console.error('Error verifying two-factor code:', verificationError);
            setTwoFactorError('Unable to verify the code. Try again later.');
        } finally {
            setTwoFactorLoading(false);
        }
    };

    const closeTwoFactor = () => {
        if (twoFactorLoading) return;
        setTwoFactorRequired(false);
        setTwoFactorError('');
    };

    return {
        error, errormessage, closeAlert,
        cargando,
        handleSubmit,
        twoFactorRequired,
        twoFactorLoading,
        twoFactorError,
        handleTwoFactorSubmit,
        closeTwoFactor
    }
}