CREATE TABLE ventasimple (
  id_ventasimple INT AUTO_INCREMENT PRIMARY KEY,
  id_producto INT NOT NULL,
  cantidad INT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  id_cliente INT NOT NULL
);