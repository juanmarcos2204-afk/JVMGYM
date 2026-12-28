export class EstadoNavegacion {

    constructor(cantidadPorPagina) {

        this.paginaActual = 1;
        this.cantidadPorPagina = cantidadPorPagina;

        this.totalRegistros = 0;
        this.totalPaginas = 0;

        this.filtroActivo = null;
        this.textoBuscar = null;
    }

    actualizar(cantidadRegistros) {

        this.totalRegistros = cantidadRegistros;

        this.totalPaginas = Math.ceil(
            this.totalRegistros / this.cantidadPorPagina
        );

        this.paginaActual = Math.max(
            1,
            Math.min(this.paginaActual, this.totalPaginas)
        );
    }

    irPrimera() {

        this.paginaActual = 1;
    }

    irUltima() {

        this.paginaActual = Math.max(1, this.totalPaginas);
    }

    irAnterior() {

        if (this.paginaActual > 1) {

            this.paginaActual--;
        }
    }

    irSiguiente() {

        if (this.paginaActual < this.totalPaginas) {

            this.paginaActual++;
        }
    }

    calcularRango() {

        if (this.totalRegistros === 0) {

            return {
                desde: 0,
                hasta: 0
            };
        }

        const desde = 1 +
            (this.paginaActual - 1) * this.cantidadPorPagina;

        const hasta = Math.min(
            desde + this.cantidadPorPagina - 1,
            this.totalRegistros
        );

        return { desde, hasta };
    }

    textoRegistros() {

        const { desde, hasta } = this.calcularRango();

        return `Del ${desde} al ${hasta} de ${this.totalRegistros}`;
    }

    textoPaginas() {

        if (this.totalPaginas === 0) {

            return "0 de 0";
        }

        return `${this.paginaActual} de ${this.totalPaginas}`;
    }

    inicializar() {

        this.paginaActual = 1;
        this.filtroActivo = null;
        this.textoBuscar = null;
    }
}