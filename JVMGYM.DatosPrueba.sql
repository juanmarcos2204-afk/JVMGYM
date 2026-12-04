/* ============================================================
   Datos de prueba para JVMGYM
   ------------------------------------------------------------
   - Idempotente: se puede ejecutar más de una vez.
   - Duraciones de membresía con su CantidadDias.
   - Membresías, métodos de pago, clientes, vinculaciones
     (ClientesMembresias) y pagos de ejemplo.
   - Las fechas de las vinculaciones son relativas a hoy:
     Fin = Inicio + CantidadDias de la duración.
   ============================================================ */

USE JVMGYM;
GO

SET NOCOUNT ON;
GO

/* ------------------------------------------------------------
   1) Duraciones de membresía
   ------------------------------------------------------------ */
INSERT INTO DuracionesMembresias (Nombre, CantidadDias)
SELECT v.Nombre, v.CantidadDias
FROM (VALUES
    ('Diaria', 1),
    ('Semanal', 7),
    ('Quincenal', 15),
    ('Mensual', 30),
    ('Trimestral', 90),
    ('Semestral', 180),
    ('Anual', 365)
) AS v(Nombre, CantidadDias)
WHERE NOT EXISTS (
    SELECT 1 FROM DuracionesMembresias d WHERE d.Nombre = v.Nombre
);
GO

/* ------------------------------------------------------------
   2) Membresías (catálogo)
   ------------------------------------------------------------ */
INSERT INTO Membresias (Tipo, Precio, IdDuracionMembresia)
SELECT v.Tipo, v.Precio, d.IdDuracionMembresia
FROM (VALUES
    ('Pase Diario',     CAST(3000.00  AS DECIMAL(12,2)), 'Diaria'),
    ('Pase Semanal',    CAST(15000.00 AS DECIMAL(12,2)), 'Semanal'),
    ('Pase Quincenal',  CAST(25000.00 AS DECIMAL(12,2)), 'Quincenal'),
    ('Pase Mensual',    CAST(45000.00 AS DECIMAL(12,2)), 'Mensual'),
    ('Pase Trimestral', CAST(120000.00 AS DECIMAL(12,2)), 'Trimestral'),
    ('Pase Semestral',  CAST(210000.00 AS DECIMAL(12,2)), 'Semestral'),
    ('Pase Anual',      CAST(380000.00 AS DECIMAL(12,2)), 'Anual')
) AS v(Tipo, Precio, Duracion)
JOIN DuracionesMembresias d ON d.Nombre = v.Duracion
WHERE NOT EXISTS (
    SELECT 1 FROM Membresias m WHERE m.Tipo = v.Tipo
);
GO

/* ------------------------------------------------------------
   3) Métodos de pago
   ------------------------------------------------------------ */
INSERT INTO MetodosDePago (Nombre)
SELECT v.Nombre
FROM (VALUES
    ('Efectivo'),
    ('Tarjeta de Débito'),
    ('Tarjeta de Crédito'),
    ('Transferencia'),
    ('Mercado Pago')
) AS v(Nombre)
WHERE NOT EXISTS (
    SELECT 1 FROM MetodosDePago mp WHERE mp.Nombre = v.Nombre
);
GO

/* ------------------------------------------------------------
   4) Clientes
   ------------------------------------------------------------ */
INSERT INTO Clientes (Nombre, Apellido, DNI, Telefono, Domicilio, FechaAlta, Activo)
SELECT v.Nombre, v.Apellido, v.DNI, v.Telefono, v.Domicilio, v.FechaAlta, v.Activo
FROM (VALUES
    ('Juan',      'Pérez',    '30111222', '11-5555-1001', 'Av. Rivadavia 1234', CAST('2026-01-15' AS DATE), CAST(1 AS BIT)),
    ('María',     'Gómez',    '30222333', '11-5555-1002', 'Belgrano 567',       CAST('2026-02-03' AS DATE), CAST(1 AS BIT)),
    ('Carlos',    'Rodríguez','30333444', '11-5555-1003', 'San Martín 890',     CAST('2026-02-20' AS DATE), CAST(1 AS BIT)),
    ('Lucía',     'Fernández','30444555', '11-5555-1004', 'Mitre 432',          CAST('2026-03-05' AS DATE), CAST(1 AS BIT)),
    ('Diego',     'López',    '30555666', '11-5555-1005', 'Sarmiento 777',      CAST('2026-03-18' AS DATE), CAST(1 AS BIT)),
    ('Ana',       'Martínez', '30666777', '11-5555-1006', 'Alem 321',           CAST('2026-04-02' AS DATE), CAST(1 AS BIT)),
    ('Pablo',     'Sánchez',  '30777888', '11-5555-1007', 'Corrientes 654',     CAST('2026-04-22' AS DATE), CAST(1 AS BIT)),
    ('Sofía',     'Romero',   '30888999', '11-5555-1008', 'Lavalle 987',        CAST('2026-05-10' AS DATE), CAST(1 AS BIT)),
    ('Martín',    'Díaz',     '30999000', '11-5555-1009', 'Callao 147',         CAST('2026-05-28' AS DATE), CAST(1 AS BIT)),
    ('Valentina', 'Torres',   '31000111', '11-5555-1010', 'Entre Ríos 258',     CAST('2026-06-15' AS DATE), CAST(1 AS BIT)),
    ('Nicolás',   'Ruiz',     '31111222', '11-5555-1011', 'Pueyrredón 369',     CAST('2026-07-01' AS DATE), CAST(1 AS BIT)),
    ('Camila',    'Flores',   '31222333', '11-5555-1012', 'Córdoba 741',        CAST('2026-07-19' AS DATE), CAST(0 AS BIT)),
    ('Bruno',     'Acosta',   '31333444', '11-5555-1013', 'Paraguay 852',       CAST('2026-08-07' AS DATE), CAST(1 AS BIT)),
    ('Julieta',   'Herrera',  '31444555', '11-5555-1014', 'Uruguay 963',        CAST('2026-08-25' AS DATE), CAST(1 AS BIT)),
    ('Facundo',   'Medina',   '31555666', '11-5555-1015', 'Salta 159',          CAST('2026-09-12' AS DATE), CAST(1 AS BIT))
) AS v(Nombre, Apellido, DNI, Telefono, Domicilio, FechaAlta, Activo)
WHERE NOT EXISTS (
    SELECT 1 FROM Clientes c WHERE c.DNI = v.DNI
);
GO

/* ------------------------------------------------------------
   5) Vinculaciones cliente - membresía
      OffsetInicio: días respecto de hoy (negativo = pasado).
      Fin se calcula con la CantidadDias de la duración.
      Activo: estado manual del vínculo.
   ------------------------------------------------------------ */
DECLARE @hoy DATE = CAST(GETDATE() AS DATE);

INSERT INTO ClientesMembresias (IdCliente, IdMembresia, Inicio, Fin, Activo)
SELECT c.IdCliente,
       m.IdMembresia,
       DATEADD(DAY, v.OffsetInicio, @hoy),
       DATEADD(DAY, d.CantidadDias, DATEADD(DAY, v.OffsetInicio, @hoy)),
       v.Activo
FROM (VALUES
    -- Membresías vigentes
    ('30111222', 'Pase Mensual',    -10, CAST(1 AS BIT)),
    ('30222333', 'Pase Trimestral', -30, CAST(1 AS BIT)),
    ('30333444', 'Pase Semanal',     -2, CAST(1 AS BIT)),
    ('30444555', 'Pase Anual',     -100, CAST(1 AS BIT)),
    ('30666777', 'Pase Quincenal',   -5, CAST(1 AS BIT)),
    ('30777888', 'Pase Mensual',    -20, CAST(1 AS BIT)),
    ('30888999', 'Pase Semestral',  -60, CAST(1 AS BIT)),
    ('30999000', 'Pase Diario',      -1, CAST(1 AS BIT)),
    ('31000111', 'Pase Mensual',    -30, CAST(1 AS BIT)),
    ('31222333', 'Pase Mensual',    -15, CAST(1 AS BIT)),
    ('31444555', 'Pase Anual',     -365, CAST(1 AS BIT)),
    ('31555666', 'Pase Mensual',     -5, CAST(1 AS BIT)),
    -- Membresías vencidas
    ('30555666', 'Pase Mensual',    -45, CAST(0 AS BIT)),
    ('31111222', 'Pase Trimestral',-120, CAST(0 AS BIT)),
    ('31333444', 'Pase Quincenal',  -20, CAST(0 AS BIT)),
    -- Historial anterior
    ('30111222', 'Pase Semanal',    -40, CAST(0 AS BIT)),
    ('30555666', 'Pase Mensual',   -100, CAST(0 AS BIT)),
    ('31111222', 'Pase Trimestral',-300, CAST(0 AS BIT))
) AS v(DNI, Tipo, OffsetInicio, Activo)
JOIN Clientes c ON c.DNI = v.DNI
JOIN Membresias m ON m.Tipo = v.Tipo
JOIN DuracionesMembresias d ON d.IdDuracionMembresia = m.IdDuracionMembresia
WHERE NOT EXISTS (
    SELECT 1 FROM ClientesMembresias cm
    WHERE cm.IdCliente = c.IdCliente
      AND cm.IdMembresia = m.IdMembresia
      AND cm.Inicio = DATEADD(DAY, v.OffsetInicio, @hoy)
);
GO

/* ------------------------------------------------------------
   6) Pagos de ejemplo
   ------------------------------------------------------------ */
DECLARE @hoy DATE = CAST(GETDATE() AS DATE);

INSERT INTO Pagos (IdCliente, IdMetodoPago, Fecha)
SELECT c.IdCliente,
       mp.IdMetodoPago,
       DATEADD(DAY, v.OffsetFecha, @hoy)
FROM (VALUES
    ('30111222', 'Efectivo',            -10),
    ('30222333', 'Tarjeta de Débito',   -30),
    ('30333444', 'Efectivo',             -2),
    ('30444555', 'Transferencia',      -100),
    ('30555666', 'Efectivo',            -45),
    ('30666777', 'Mercado Pago',         -5),
    ('30777888', 'Tarjeta de Crédito',  -20),
    ('30888999', 'Transferencia',       -60),
    ('30999000', 'Efectivo',             -1),
    ('31000111', 'Tarjeta de Débito',   -30),
    ('31111222', 'Transferencia',      -120),
    ('31222333', 'Efectivo',            -15),
    ('31333444', 'Efectivo',            -20),
    ('31444555', 'Tarjeta de Crédito', -365),
    ('31555666', 'Mercado Pago',         -5),
    ('30111222', 'Efectivo',            -40)
) AS v(DNI, Metodo, OffsetFecha)
JOIN Clientes c ON c.DNI = v.DNI
JOIN MetodosDePago mp ON mp.Nombre = v.Metodo
WHERE NOT EXISTS (
    SELECT 1 FROM Pagos p
    WHERE p.IdCliente = c.IdCliente
      AND p.IdMetodoPago = mp.IdMetodoPago
      AND p.Fecha = DATEADD(DAY, v.OffsetFecha, @hoy)
);
GO

PRINT 'Datos de prueba cargados correctamente.';
GO
