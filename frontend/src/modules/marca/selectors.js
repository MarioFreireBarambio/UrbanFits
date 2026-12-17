const getModuleState = (state) => state.marca;

const getUserState = (state) => state.user;


export const getUser = state => 
    getUserState(state).user;

export const getMarca = state => 
    getModuleState(state).marca;

export const getNombre = state => 
     getMarca(state).nombre;

export const getDescripcion = state =>
    getMarca(state).descripcion;

export const getImage = state =>
    getMarca(state).image;