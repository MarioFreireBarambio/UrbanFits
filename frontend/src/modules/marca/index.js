import * as actions from './actions';
import * as actionTypes from './actionTypes';
import reducer from './reducer';
import * as selectors from './selectors';

export { default as CrearMarca } from './components/CrearMarca';
export {default as EditarMarca} from './components/EditarMarca';
export {default as CrearProducto} from './components/CrearProducto';
export {default as MarcaDetails} from './components/MarcaDetails';
export {default as AddImagenesProducto} from './components/AddImagenesProducto';
export {default as VerComingSoon} from './components/VerComingSoon';


export default { actions, actionTypes, reducer, selectors };
