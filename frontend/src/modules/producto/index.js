import * as actions from './actions';
import * as actionTypes from './actionTypes';
import reducer from './reducer';

export { default as ProductoDetails } from './components/ProductoDetails';
export { default as EditarProducto } from './components/EditarProducto';
export { default as EliminarProducto } from './components/EliminarProducto';
export { default as EditarImagenesProducto } from './components/EditarImagenesProducto';
export { default as ProductosFeed } from './components/ProductosFeed';


export default { actions, actionTypes, reducer };