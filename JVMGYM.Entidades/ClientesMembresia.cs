namespace JVMGYM.Entidades
{
    public class ClientesMembresia
    {
        private int _idClienteMembresia;
        private int _idCliente;
        private int _idMembresia;
        public Membresia Membresias { get; set; } = null!;
        public Cliente Cliente { get; set; } = null!;
        public DateOnly Inicio { get; set; }
        public DateOnly Fin { get; set; }
        public bool Activo { get; set; }

        public int IdMembresia
        {
            get { return _idMembresia; }
            set
            {
                if (value <= 0)
                {
                    throw new ArgumentOutOfRangeException("El Id no puede ser igual o menor a cero");
                }
                _idMembresia = value;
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

        public int IdClienteMembresia
        {
            get { return _idClienteMembresia; }
            set { _idClienteMembresia = value; }
        }

    }
}
