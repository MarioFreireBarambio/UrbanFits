package com.urbanfit.urbanfit.model.entities;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;



/**
 * The Interface UserDao.
 */
public interface UsuarioDao extends JpaRepository<Usuario, Long> {

	/**
	 * Exists by user name.
	 *
	 * @param userName the user name
	 * @return true, if successful
	 */
	boolean existsByUserName(String userName);

	/**
	 * Find by user name.
	 *
	 * @param userName the user name
	 * @return the optional
	 */
	Optional<Usuario> findByUserName(String userName);


	Optional<Usuario> findById(Long id);

	boolean existsByEmail(String email);

}
    
