import * as actionTypes from './actionTypes';
import backend from '../../backend';

const signUpCompleted = authenticatedUser => ({
    type: actionTypes.SIGN_UP_COMPLETED,
    authenticatedUser
});

export const signUp = (user, onSuccess, onErrors, reauthenticationCallback) => dispatch =>
    backend.userService.signUp(user,
        authenticatedUser => {
            dispatch(signUpCompleted(authenticatedUser));
            onSuccess();
        },
        onErrors,
        reauthenticationCallback);

const loginCompleted = authenticatedUser => ({
    type: actionTypes.LOGIN_COMPLETED,
    authenticatedUser
});

export const login = (userName, password, onSuccess, onErrors, reauthenticationCallback) => dispatch =>
    backend.userService.login(userName, password,
        authenticatedUser => {
            dispatch(loginCompleted(authenticatedUser));
            onSuccess();
        },
        onErrors,
        reauthenticationCallback
    );

export const tryLoginFromServiceToken = reauthenticationCallback => dispatch =>
    backend.userService.tryLoginFromServiceToken(
        authenticatedUser => {
            if (authenticatedUser) {
                dispatch(loginCompleted(authenticatedUser));
            }
        },
        reauthenticationCallback
    );
    

export const logout = () => {

    backend.userService.logout();

    return {type: actionTypes.LOGOUT};

};

export const updateProfileCompleted = user => ({
    type: actionTypes.UPDATE_PROFILE_COMPLETED,
    user
})

export const updateProfile = (user, onSuccess, onErrors) => dispatch =>
    backend.userService.updateProfile(user, 
        user => {
            dispatch(updateProfileCompleted(user));
            onSuccess();
        },
        onErrors);

export const changePassword = (id, oldPassword, newPassword, onSuccess, onErrors) => () =>
    backend.userService.changePassword(id, oldPassword, newPassword, onSuccess, onErrors);



const deleteUserCompleted = userId => ({
    type: actionTypes.DELETE_USER_COMPLETED,
    userId
});

export const deleteUser = (userId, adminId, onSuccess, onErrors) => dispatch =>
    backend.userService.deleteUser(userId, adminId,
        () => {
            dispatch(deleteUserCompleted(userId));
            onSuccess();
        },
        onErrors
    );

const listUsersCompleted = users => ({
    type: actionTypes.LIST_USERS_COMPLETED,
    users
});

export const listUsers = (onSuccess, onErrors) => dispatch =>
    backend.userService.listUsers(
        users => {
            dispatch(listUsersCompleted(users));
            onSuccess(users);
        },
        onErrors
    );




    const banearProductoCompleted = (productoId) => ({
        type: actionTypes.BANEAR_PRODUCTO_COMPLETED,
        productoId
    });
    

    export const banearProducto = (productoId, motivo, adminId, onSuccess, onErrors) => (dispatch) => {
        backend.userService.banearProducto(
            productoId, motivo, adminId,
            () => {
                dispatch(banearProductoCompleted(productoId));
                if (typeof onSuccess === 'function') {
                    onSuccess();
                } else {
                    console.error('onSuccess no es una función');
                }
            },
            onErrors
        );
    };
    
    


    const obtenerNotificacionesMarcadasCompleted = (notificaciones) => ({
        type: actionTypes.OBTENER_NOTIFICACIONES_MARCADAS_COMPLETED,
        notificaciones
    });
    
    export const obtenerNotificacionesMarcadas = (usuarioId, onSuccess, onErrors) => (dispatch) =>
        backend.userService.obtenerNotificacionesMarcadas(
            usuarioId,
            (notificaciones) => {
                dispatch(obtenerNotificacionesMarcadasCompleted(notificaciones));
                onSuccess(notificaciones);
            },
            onErrors
        );

        const obtenerNotificacionesCompleted = (notificaciones) => ({
            type: actionTypes.OBTENER_NOTIFICACIONES_COMPLETED,
            notificaciones
        });
        
        export const obtenerNotificaciones = (usuarioId, onSuccess, onErrors) => (dispatch) =>
            backend.userService.obtenerNotificacionesMarcadas(
                usuarioId,
                (notificaciones) => {
                    dispatch(obtenerNotificacionesCompleted(notificaciones));
                    onSuccess(notificaciones);
                },
                onErrors
            );
        
    
            const getUnreadNotificationsCountCompleted = (count) => ({
                type: actionTypes.GET_UNREAD_NOTIFICATIONS_COUNT_COMPLETED,
                count
            });
            
            export const getUnreadNotificationsCount = (usuarioId, onSuccess, onErrors) => (dispatch) => {
                backend.userService.obtenerCantidadNotificacionesNoLeidas(usuarioId, 
                    (count) => {
                        dispatch(getUnreadNotificationsCountCompleted(count)); 
                        onSuccess(count); 
                    },
                    onErrors
                );
            };


        const listBannedProductsCompleted = (productos) => ({
            type: actionTypes.LIST_BANNED_PRODUCTS_COMPLETED,
            productos
        });

        export const listBannedProducts = (onSuccess, onErrors) => (dispatch) => {
            backend.userService.listBannedProducts(
                (productos) => {
                    dispatch(listBannedProductsCompleted(productos));
                    onSuccess(productos);
                },
                onErrors
            );
        };

        const desbanearProductoCompleted = (productoId) => ({
            type: actionTypes.DESBANEAR_PRODUCTO_COMPLETED,
            productoId
        });

        export const desbanearProducto = (productoId, onSuccess, onErrors) => (dispatch) => {
            backend.userService.desbanearProducto(
                productoId,
                () => {
                    dispatch(desbanearProductoCompleted(productoId));
                    onSuccess(productoId);
                },
                onErrors
            );
        };
