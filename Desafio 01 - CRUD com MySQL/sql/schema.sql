CREATE TABLE IF NOT EXISTS products (
  id         INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  name       VARCHAR(120)  NOT NULL,
  category   ENUM('cafe', 'bebida', 'doce', 'salgado') NOT NULL,
  price      DECIMAL(10,2) NOT NULL,
  stock      INT UNSIGNED  NOT NULL DEFAULT 0,
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT chk_products_price CHECK (price > 0)
);
