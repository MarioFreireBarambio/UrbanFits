import {config, appFetch, setServiceToken, getServiceToken, removeServiceToken, setReauthenticationCallback} from './appFetch';

    export const login = (userName, password, onSuccess, onErrors, reauthenticationCallback) =>
        appFetch('/urbanfit/api/users/login', config('POST', {userName, password}),
            authenticatedUser => {
                setServiceToken(authenticatedUser.serviceToken);              
                setReauthenticationCallback(reauthenticationCallback);
                onSuccess(authenticatedUser);
            }, 
            onErrors);    
        

export const tryLoginFromServiceToken = (onSuccess, reauthenticationCallback) => {

    const serviceToken = getServiceToken();

    if (!serviceToken) {
        onSuccess();
        return;
    }

    setReauthenticationCallback(reauthenticationCallback);

    appFetch('/urbanfit/api/users/loginFromServiceToken', config('POST'),
        authenticatedUser => onSuccess(authenticatedUser),
        () => removeServiceToken()
    );

}

export const signUp = (user, onSuccess, onErrors, reauthenticationCallback) => {

    appFetch('/urbanfit/api/users/signUp', config('POST', user), 
        authenticatedUser => {
            setServiceToken(authenticatedUser.serviceToken);
            setReauthenticationCallback(reauthenticationCallback);
            onSuccess(authenticatedUser);
        }, 
        onErrors);

}

export const logout = () => removeServiceToken();

export const updateProfile = (user, onSuccess, onErrors) =>
    appFetch(`/urbanfit/api/users/${user.id}`, config('PUT', user),
        onSuccess, onErrors);

export const changePassword = (id, oldPassword, newPassword, onSuccess,
    onErrors) =>
    appFetch(`/urbanfit/api/users/${id}/changePassword`, 
        config('POST', {oldPassword, newPassword}),
        onSuccess, onErrors);



        export const deleteUser = (userId, adminId, onSuccess, onErrors) => {
            const url = `/urbanfit/api/users/eliminar/${userId}?adminId=${adminId}`;
            
            const configWithHeaders = {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            };

            appFetch(url, configWithHeaders, onSuccess, onErrors);
        };



export const listUsers = (onSuccess, onErrors) => {
    appFetch('/urbanfit/api/users/usuarios', config('GET'),
        onSuccess,
        onErrors
    );
};



export const banearProducto = (productoId, motivo, adminId, onSuccess, onErrors) => {
    const url = `/urbanfit/api/users/${productoId}/banear?motivo=${encodeURIComponent(motivo)}&adminId=${adminId}`;
    
    appFetch(url, config("POST"), onSuccess, onErrors);
};


export const obtenerNotificacionesMarcadas = (usuarioId, onSuccess, onErrors) => {
    const url = `/urbanfit/api/users/${usuarioId}/notificacionesMarcadas`;
    
    appFetch(url, config("GET"), onSuccess, onErrors);
};

export const obtenerNotificaciones = (usuarioId, onSuccess, onErrors) => {
    const url = `/urbanfit/api/users/${usuarioId}/notificaciones`;
    
    appFetch(url, config("GET"), onSuccess, onErrors);
};


export const obtenerCantidadNotificacionesNoLeidas = (usuarioId, onSuccess, onErrors) => {
    const url = `/urbanfit/api/users/${usuarioId}/notificaciones/unread-count`; 

    appFetch(url, config("GET"), onSuccess, onErrors); 
};


export const listBannedProducts = (onSuccess, onErrors) => {
    const url = `/urbanfit/api/users/list-banned`;
    appFetch(url, config("GET"), onSuccess, onErrors);
};


export const desbanearProducto = (productoId, onSuccess, onErrors) => {
    const url = `/urbanfit/api/users/desbanear?productoId=${productoId}`;
    appFetch(url, config("POST"), onSuccess, onErrors);
};
