INSERT INTO Usuario (userName, password, firstName, lastName, email, role) VALUES
('admin', '$2a$10$baYqczXSXUH5ny/gRo0HzOjv9HS6dVsnu702Uu0loeFebXxaNxoc.', 'Admin', 'Demo', 'admin@urbanfits.local', 2);

INSERT INTO Marca (usuario_id, nombre, descripcion)
VALUES (1, 'Asfalto Studio', 'Asfalto Studio es una marca ficticia creada como dato de ejemplo para UrbanFits. Ropa urbana de corte sencillo, tejidos comodos y producciones cortas, pensada para el dia a dia en la ciudad.');

INSERT INTO Producto (nombre, descripcion, precio, category, estado, marca_id)
VALUES 
('Chaqueta Streetline', 'Chaqueta estilo urbano con corte recto y detalles desgastados. Ideal para entretiempo y combinaciones versatiles.', 49.99, 1, 0, 1), 
('Camiseta Basica Asfalto', 'Camiseta unisex de algodon suave con efecto lavado. Logo minimalista en el pecho y cuello redondo.', 29.99, 1, 0, 1),
('Hoodie Grafica Asfalto', 'Sudadera con capucha y estampado grafico exclusivo en la espalda. Corte estandar y tejido suave.', 19.99, 1, 0, 1),
('Pantalon Cargo Urbano', 'Pantalon cargo comodo y funcional, con multiples bolsillos y ajuste en los tobillos. Perfecto para el dia a dia.', 39.99, 2, 0, 1);


INSERT INTO ProductoTalla (producto_id, talla, stock) VALUES 
(1, 1, 100), 
(2, 2, 200), 
(3, 4, 120), 
(4, 3, 50);



