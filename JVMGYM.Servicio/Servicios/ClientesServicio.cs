using JVMGYM.Datos.Interfaces;
using JVMGYM.Entidades;
using JVMGYM.Servicio.Dtos.Clientes;
using JVMGYM.Servicio.DTOs.Clientes;
using JVMGYM.Servicio.DTOs.Paginación;
using JVMGYM.Servicio.Interfaces;
using JVMGYM.Servicio.Mapeadores;
using System.ComponentModel;
namespace JVMGYM.Servicio.Servicios
{
    public class ClientesServicio : IClientesServicio
    {
        private readonly IClientesRepositorio _clienteRepositorio;
        private readonly IUnitOfWork _unitOfWork;
        public ClientesServicio(IClientesRepositorio clientesRepositorio, IUnitOfWork unitOfWork)
        {
            _clienteRepositorio = clientesRepositorio;
            _unitOfWork = unitOfWork;
        }
        public void Agregar(ClienteCreateDto clienteCreateDto)
        {
            Cliente clientes = clienteCreateDto.ToEntidad();
            if (_clienteRepositorio.Existe(clientes))
            {
                throw new ArgumentException("Cliente ya existente");
            }
            try
            {
                _clienteRepositorio.Agregar(clientes);
                _unitOfWork.SaveChanges();
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }
        public void Editar(ClienteEditDto clienteEditDto)
        {
            if (clienteEditDto.IdCliente == 0)
                throw new ArgumentOutOfRangeException("El Id del Cliente debe ser mayor a cero");
            Cliente clientes = clienteEditDto.ToEntidad();
            if (_clienteRepositorio.Existe(clientes))
            {
                throw new ArgumentException("Cliente ya existente");
            }
            _clienteRepositorio.Editar(clientes);
            _unitOfWork.SaveChanges();
        }
        public void Eliminar(int clienteId)
        {
            if (clienteId <= 0)
            {
                throw new ArgumentOutOfRangeException("El Id del cliente no puede ser menor a cero");
            }
            var cliente = _clienteRepositorio.ObtenerPorId(clienteId);

            if (cliente is null)
            {
                throw new KeyNotFoundException($"No se encontró un cliente con el ID {clienteId}");
            }
            try
            {
                _clienteRepositorio.Eliminar(clienteId);
                _unitOfWork.SaveChanges();
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }

        public List<ClientesListDto> FiltrarPorActivo(bool activo)
        {
            return _clienteRepositorio.FiltrarPorActivo(activo).Select(c => c.ToListDto()).ToList();
        }

        public ClienteEditDto ObtenerParaEditar(int id)
        {
            if (id <= 0)
                throw new ArgumentException("El ID del cliente debe ser un entero mayor a cero.", nameof(id));
            Cliente? cliente = _clienteRepositorio.ObtenerPorId(id);
            if (cliente is null) throw new ArgumentException(nameof(id), $"Id {id} no encontrado");
            ClienteEditDto clienteEditDto = cliente.ToEditDto();
            return clienteEditDto;
        }

        public List<ClientesListDto> ObtenerDatosCombo()
        {
            var lista = _clienteRepositorio.ObtenerTodos().Select(c => c.ToListDto()).ToList();
            lista.Insert(0, new ClientesListDto
            {
                IdCliente = 0,
                Nombre = "Seleccione"
            });
            return lista;

        }

        public List<ClientesListDto> ObtenerTodos()
        {
            return _clienteRepositorio.ObtenerTodos().Select(c => c.ToListDto()).ToList();
        }

        public ResultadoPaginacionDto<ClientesListDto> ObtenerPagina(int paginaActual,
            int cantidadPorPagina, bool? filtroActivo = null, string? textoBuscar = null)
        {
            var resultado = _clienteRepositorio.ObtenerPagina(paginaActual,
                cantidadPorPagina, filtroActivo, textoBuscar);
            var listaDto = resultado.lista
                    .Select(c => c.ToListDto()).ToList();
            return new ResultadoPaginacionDto<ClientesListDto>
            {
                Items = listaDto,
                TotalRegistros = resultado.cantidadRegistros,
                CantidadPorPagina = cantidadPorPagina,
                PaginaActual = paginaActual
            };
        }
        public ClienteDetailDto? ObtenerPorId(int idCliente)
        {
            var cliente = _clienteRepositorio.ObtenerPorId(idCliente);
            if (cliente is null)
                throw new KeyNotFoundException($"El cliente ID {idCliente} no fue encontrada");
            return cliente.ToDetailDto();

        }
        public BindingList<ClienteMembresiaListDto> ObtenerMembresiasPorCliente(int idCliente)
        {
            if (idCliente <= 0)
                throw new ArgumentOutOfRangeException("El ID del cliente debe ser mayor a cero.");
            var membresias = _clienteRepositorio.ObtenerMembresiasPorCliente(idCliente)
                .Select(cm => cm.ToListDto())
                .ToList();
            return new BindingList<ClienteMembresiaListDto>(membresias);
        }

        public void Activar(int idCliente)
        {
            var cliente = _clienteRepositorio.ObtenerPorId(idCliente);

            if (cliente is null)
                throw new KeyNotFoundException("Cliente no encontrado");

            cliente.Activar();

            _unitOfWork.SaveChanges();
        }

        public void Desactivar(int idCliente)
        {
            var cliente = _clienteRepositorio.ObtenerPorId(idCliente)
                ?? throw new KeyNotFoundException("Cliente no encontrado.");

            cliente.Desactivar();

            _unitOfWork.SaveChanges();
        }
    }
}
