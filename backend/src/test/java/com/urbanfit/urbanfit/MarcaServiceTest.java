package com.urbanfit.urbanfit;

import static org.junit.jupiter.api.Assertions.*;

import java.io.IOException;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import com.urbanfit.urbanfit.model.common.exceptions.DuplicateInstanceException;
import com.urbanfit.urbanfit.model.common.exceptions.InstanceNotFoundException;
import com.urbanfit.urbanfit.model.entities.Marca;
import com.urbanfit.urbanfit.model.entities.Usuario;
import com.urbanfit.urbanfit.model.services.MarcaService;
import com.urbanfit.urbanfit.model.services.UsuarioService;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class MarcaServiceTest {

    @Autowired
    private MarcaService marcaService;

    @Autowired
    private UsuarioService usuarioService;

    private final Long NON_EXISTENT_ID = -1L;

    private Usuario createUser(String userName) throws DuplicateInstanceException {
        Usuario usuario = new Usuario(userName, "password", "firstName", "lastName", userName + "@test.com");
        usuarioService.signUp(usuario);
        return usuario;
    }

    private Marca createMarca(Usuario usuario, String nombre) throws InstanceNotFoundException, DuplicateInstanceException {
        Marca marca = new Marca();
        marca.setNombre(nombre);
        marca.setDescripcion("Descripcion de prueba");
        marca.setUsuario(usuario);
        return marcaService.crearMarca(marca);
    }

    @Test
    void testCrearMarca_Success() throws InstanceNotFoundException, DuplicateInstanceException {
        Usuario usuario = createUser("user");
        Marca marca = createMarca(usuario, "Test Marca");

        assertNotNull(marca);
        assertEquals("Test Marca", marca.getNombre());
    }

    @Test
    void testCrearMarca_UserNotFound() {
        Marca marca = new Marca();
        marca.setNombre("Test Marca");
        marca.setDescripcion("Descripcion de prueba");
        marca.setUsuario(new Usuario());
        marca.getUsuario().setId(NON_EXISTENT_ID);

        assertThrows(InstanceNotFoundException.class, () -> marcaService.crearMarca(marca));
    }

    @Test
    void testEditarMarca_Success() throws InstanceNotFoundException, IOException, DuplicateInstanceException {
        Usuario usuario = createUser("user");
        Marca marca = createMarca(usuario, "Test Marca");

        Marca updatedMarca = marcaService.editarMarca(marca.getId(), usuario.getId(), "New Name", "New Description", null);

        assertEquals("New Name", updatedMarca.getNombre());
        assertEquals("New Description", updatedMarca.getDescripcion());
    }

    @Test
    void testEditarMarca_MarcaNotFound() {
        assertThrows(InstanceNotFoundException.class, () -> 
            marcaService.editarMarca(NON_EXISTENT_ID, 1L, "New Name", "New Description", null));
    }

    @Test
    void testFindMarcaByUser_Success() throws InstanceNotFoundException, DuplicateInstanceException {
        Usuario usuario = createUser("user");
        Marca marca = createMarca(usuario, "Test Marca");

        Marca result = marcaService.findMarcaByUser(usuario.getId());
        assertEquals(marca.getId(), result.getId());
    }

    @Test
    void testFindMarcaByUser_NotFound() {
        assertThrows(InstanceNotFoundException.class, () -> marcaService.findMarcaByUser(NON_EXISTENT_ID));
    }


    @Test
    void testFindMarca_NotFound() {
        assertThrows(InstanceNotFoundException.class, () -> marcaService.findMarca(NON_EXISTENT_ID));
    }

}

