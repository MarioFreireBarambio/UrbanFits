import {useSelector} from 'react-redux';
import {Route, Routes} from 'react-router-dom';

import AppGlobalComponents from './AppGlobalComponents';
import Home from './Home';
import {Login, SignUp, UpdateProfile, ChangePassword, Logout, ListaUsuarios, ProductosBanned} from '../../users';
import {CrearMarca, EditarMarca, MarcaDetails, CrearProducto, AddImagenesProducto, VerComingSoon } from '../../marca';
import {EliminarProducto, EditarProducto, ProductoDetails, EditarImagenesProducto, ProductosFeed} from '../../producto';
import {VerCarrito} from '../../carrito';

import users from '../../users';
import Notificaciones from '../../users/components/Notificaciones';

const Body = () => {

    const loggedIn = useSelector(users.selectors.isLoggedIn);
    
   return (

        <div className="container">
            <br/>
            <AppGlobalComponents/>
            <Routes>
                <Route path="/*" element={<Home/>}/>
                {loggedIn && <Route path="/users/update-profile" element={<UpdateProfile/>}/>}
                {loggedIn && <Route path="/users/change-password" element={<ChangePassword/>}/>}
                {loggedIn && <Route path="/users/logout" element={<Logout/>}/>}
                {loggedIn && <Route path="/users/:id/notificacionesMarcadas" element={<Notificaciones/>}/>}
                {loggedIn && <Route path="/users/usuarios" element={<ListaUsuarios/>}/>}
                {loggedIn && <Route path="/users/list-banned" element={<ProductosBanned/>}/>}
                {loggedIn && <Route path="/marcas/crear" element={<CrearMarca/>}/>}
                {loggedIn && <Route path="/marcas/:id/editar" element={<EditarMarca/>}/>}
                <Route path="/marcas/marca-details/:id" element={<MarcaDetails/>}/>
                <Route path="/marcas/:id/anadir-producto" element={<CrearProducto/>}/>
                <Route path="/marcas/:id/producto/:pid/anadir-imagenes" element={<AddImagenesProducto/>}/>
                <Route path="/marcas/:id/editar/:pid" element={<EditarProducto/>}/>
                <Route path="/marcas/:id/editar-imagen/:pid" element={<EditarImagenesProducto/>}/>
                <Route path="/marcas/:id/eliminar/:pid" element={<EliminarProducto/>}/>
                <Route path="/marcas/:id/coming-soon" element={<VerComingSoon/>}/>
                {!loggedIn && <Route path="/users/login" element={<Login/>}/>}
                {!loggedIn && <Route path="/users/signup" element={<SignUp/>}/>}
                <Route path="/productos/:id/producto-details/" element={<ProductoDetails/>}/>
                <Route path="/productos/feed" element={<ProductosFeed/>}/>
                <Route path="/carritos/:id" element={<VerCarrito/>}/>


            </Routes>
        </div>

    );

};

export default Body;
