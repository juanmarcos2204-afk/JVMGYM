namespace JVMGYM.Entidades
{
    public class Pago
    {
        private int _idPago;
        private int _idCliente;
        private int _idMetodoPago;
        public MetodosDePago MetodosDePago { get; set; } = null!;
        public Cliente Clientes { get; set; } = null!;
        public DateOnly Fecha { get; set; }

        public int IdMetodoPago
        {
            get { return _idMetodoPago; }
            set
            {
                if (value <= 0)
                {
                    throw new ArgumentOutOfRangeException("El Id no puede ser igual o menor a cero");
                }
                _idMetodoPago = value;
            }
        }
        public int IdCliente
        {
            get { return _idCliente; }
            set
            {
                if (value <= 0)
                {
                    throw new ArgumentOutOfRangeException("El Id no puede ser igual o menor a cero");
                }
                _idCliente = value;
            }
        }
        public int IdPago
        {
            get { return _idPago; }
            set
            {
                if (value <= 0)
                {
                    throw new ArgumentOutOfRangeException("El Id no puede ser igual o menor a cero");
                }
                _idPago = value;
            }
        }

    }
}
