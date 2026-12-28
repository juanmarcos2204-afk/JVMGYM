namespace JVMGYM.Entidades
{
    public class Cliente
    {
        private int _Idcliente;
        private string _nombre = null!;
        private string _apellido = null!;
        private string _dni = null!;
        private string _telefono = null!;
        public string? Domicilio { get; set; }
        public DateOnly FechaAlta { get; set; }
        public string Telefono
        {
            get { return _telefono; }
            set
            {
                if (string.IsNullOrWhiteSpace(value))
                {
                    throw new ArgumentNullException("El número de telefono no puede ser nulos ni tener espacios en blanco");
                }
                _telefono = value;
            }
        }
        public string DNI
        {
            get { return _dni; }
            set
            {
                if (string.IsNullOrWhiteSpace(value))
                {
                    throw new ArgumentNullException("Los datos ingresados no deben ser nulos ni tener espacios en blanco");

                }
                _dni = value;
            }
        }
        public string Apellido
        {
            get { return _apellido; }
            set
            {
                if (string.IsNullOrWhiteSpace(value))
                {
                    throw new ArgumentNullException("Los datos ingresados no deben ser nulos ni tener espacios en blanco");
                }
                _apellido = value;
            }
        }
        public string Nombre
        {
            get { return _nombre; }
            set
            {
                if (string.IsNullOrWhiteSpace(value))
                {
                    throw new ArgumentNullException("Los datos ingresados no deben ser nulos ni tener espacios en blanco");
                }
                _nombre = value;
            }
        }
        public int IdCliente
        {
            get { return _Idcliente; }
            set
            {
                if (value < 0)
                {
                    throw new ArgumentOutOfRangeException("El Id no puede ser menor a cero");
                }
                _Idcliente = value;
            }
        }
        public bool Activo { get; set; }
        public ICollection<ClientesMembresia> ClienteMembresia { get; set; } = new List<ClientesMembresia>();

        public void Activar()
        {
            Activo = true;
        }

        public void Desactivar()
        {
            Activo = false;
        }
    }
}
