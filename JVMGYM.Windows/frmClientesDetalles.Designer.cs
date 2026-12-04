namespace JVMGYM.Windows
{
    partial class frmClientesDetalles
    {
        /// <summary>
        /// Required designer variable.
        /// </summary>
        private System.ComponentModel.IContainer components = null;

        /// <summary>
        /// Clean up any resources being used.
        /// </summary>
        /// <param name="disposing">true if managed resources should be disposed; otherwise, false.</param>
        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        /// <summary>
        /// Required method for Designer support - do not modify
        /// the contents of this method with the code editor.
        /// </summary>
        private void InitializeComponent()
        {
            lblTitulo = new Label();
            gbDatos = new GroupBox();
            lblNombre = new Label();
            txtNombre = new Label();
            lblApellido = new Label();
            txtApellido = new Label();
            lblDNI = new Label();
            txtDNI = new Label();
            lblTelefono = new Label();
            txtTelefono = new Label();
            lblDomicilio = new Label();
            txtDomicilio = new Label();
            lblFechaAlta = new Label();
            txtFechaAlta = new Label();
            lblActivo = new Label();
            txtActivo = new Label();
            lblIdCliente = new Label();
            txtNumeroCliente = new Label();
            gbMembresias = new GroupBox();
            dgvMembresias = new DataGridView();
            colTipo = new DataGridViewTextBoxColumn();
            colPrecio = new DataGridViewTextBoxColumn();
            colDuracion = new DataGridViewTextBoxColumn();
            colInicio = new DataGridViewTextBoxColumn();
            colFin = new DataGridViewTextBoxColumn();
            colActivo = new DataGridViewCheckBoxColumn();
            btnCerrar = new Button();
            gbDatos.SuspendLayout();
            gbMembresias.SuspendLayout();
            ((System.ComponentModel.ISupportInitialize)dgvMembresias).BeginInit();
            SuspendLayout();
            // 
            // lblTitulo
            // 
            lblTitulo.AutoSize = true;
            lblTitulo.Font = new Font("Segoe UI", 12F, FontStyle.Bold | FontStyle.Italic, GraphicsUnit.Point, 0);
            lblTitulo.Location = new Point(24, 16);
            lblTitulo.Name = "lblTitulo";
            lblTitulo.Size = new Size(233, 28);
            lblTitulo.TabIndex = 0;
            lblTitulo.Text = "DETALLES DEL CLIENTE";
            // 
            // gbDatos
            // 
            gbDatos.Controls.Add(lblNombre);
            gbDatos.Controls.Add(txtNombre);
            gbDatos.Controls.Add(lblApellido);
            gbDatos.Controls.Add(txtApellido);
            gbDatos.Controls.Add(lblDNI);
            gbDatos.Controls.Add(txtDNI);
            gbDatos.Controls.Add(lblTelefono);
            gbDatos.Controls.Add(txtTelefono);
            gbDatos.Controls.Add(lblDomicilio);
            gbDatos.Controls.Add(txtDomicilio);
            gbDatos.Controls.Add(lblFechaAlta);
            gbDatos.Controls.Add(txtFechaAlta);
            gbDatos.Controls.Add(lblActivo);
            gbDatos.Controls.Add(txtActivo);
            gbDatos.Controls.Add(lblIdCliente);
            gbDatos.Controls.Add(txtNumeroCliente);
            gbDatos.Location = new Point(24, 60);
            gbDatos.Name = "gbDatos";
            gbDatos.Size = new Size(760, 200);
            gbDatos.TabIndex = 1;
            gbDatos.TabStop = false;
            gbDatos.Text = "Datos del Cliente";
            // 
            // lblNombre
            // 
            lblNombre.AutoSize = true;
            lblNombre.Location = new Point(16, 30);
            lblNombre.Name = "lblNombre";
            lblNombre.Size = new Size(71, 20);
            lblNombre.TabIndex = 0;
            lblNombre.Text = "Nombre: ";
            // 
            // txtNombre
            // 
            txtNombre.BackColor = SystemColors.Window;
            txtNombre.BorderStyle = BorderStyle.FixedSingle;
            txtNombre.Location = new Point(110, 26);
            txtNombre.Name = "txtNombre";
            txtNombre.Padding = new Padding(4, 0, 0, 0);
            txtNombre.Size = new Size(240, 27);
            txtNombre.TabIndex = 1;
            txtNombre.TextAlign = ContentAlignment.MiddleLeft;
            // 
            // lblApellido
            // 
            lblApellido.AutoSize = true;
            lblApellido.Location = new Point(16, 70);
            lblApellido.Name = "lblApellido";
            lblApellido.Size = new Size(73, 20);
            lblApellido.TabIndex = 2;
            lblApellido.Text = "Apellido: ";
            // 
            // txtApellido
            // 
            txtApellido.BackColor = SystemColors.Window;
            txtApellido.BorderStyle = BorderStyle.FixedSingle;
            txtApellido.Location = new Point(110, 66);
            txtApellido.Name = "txtApellido";
            txtApellido.Padding = new Padding(4, 0, 0, 0);
            txtApellido.Size = new Size(240, 27);
            txtApellido.TabIndex = 3;
            txtApellido.TextAlign = ContentAlignment.MiddleLeft;
            // 
            // lblDNI
            // 
            lblDNI.AutoSize = true;
            lblDNI.Location = new Point(16, 110);
            lblDNI.Name = "lblDNI";
            lblDNI.Size = new Size(42, 20);
            lblDNI.TabIndex = 4;
            lblDNI.Text = "DNI: ";
            // 
            // txtDNI
            // 
            txtDNI.BackColor = SystemColors.Window;
            txtDNI.BorderStyle = BorderStyle.FixedSingle;
            txtDNI.Location = new Point(110, 106);
            txtDNI.Name = "txtDNI";
            txtDNI.Padding = new Padding(4, 0, 0, 0);
            txtDNI.Size = new Size(240, 27);
            txtDNI.TabIndex = 5;
            txtDNI.TextAlign = ContentAlignment.MiddleLeft;
            // 
            // lblTelefono
            // 
            lblTelefono.AutoSize = true;
            lblTelefono.Location = new Point(16, 150);
            lblTelefono.Name = "lblTelefono";
            lblTelefono.Size = new Size(74, 20);
            lblTelefono.TabIndex = 6;
            lblTelefono.Text = "Teléfono: ";
            // 
            // txtTelefono
            // 
            txtTelefono.BackColor = SystemColors.Window;
            txtTelefono.BorderStyle = BorderStyle.FixedSingle;
            txtTelefono.Location = new Point(110, 146);
            txtTelefono.Name = "txtTelefono";
            txtTelefono.Padding = new Padding(4, 0, 0, 0);
            txtTelefono.Size = new Size(240, 27);
            txtTelefono.TabIndex = 7;
            txtTelefono.TextAlign = ContentAlignment.MiddleLeft;
            // 
            // lblDomicilio
            // 
            lblDomicilio.AutoSize = true;
            lblDomicilio.Location = new Point(400, 30);
            lblDomicilio.Name = "lblDomicilio";
            lblDomicilio.Size = new Size(81, 20);
            lblDomicilio.TabIndex = 8;
            lblDomicilio.Text = "Domicilio: ";
            // 
            // txtDomicilio
            // 
            txtDomicilio.BackColor = SystemColors.Window;
            txtDomicilio.BorderStyle = BorderStyle.FixedSingle;
            txtDomicilio.Location = new Point(500, 26);
            txtDomicilio.Name = "txtDomicilio";
            txtDomicilio.Padding = new Padding(4, 0, 0, 0);
            txtDomicilio.Size = new Size(240, 27);
            txtDomicilio.TabIndex = 9;
            txtDomicilio.TextAlign = ContentAlignment.MiddleLeft;
            // 
            // lblFechaAlta
            // 
            lblFechaAlta.AutoSize = true;
            lblFechaAlta.Location = new Point(400, 70);
            lblFechaAlta.Name = "lblFechaAlta";
            lblFechaAlta.Size = new Size(85, 20);
            lblFechaAlta.TabIndex = 10;
            lblFechaAlta.Text = "Fecha Alta: ";
            // 
            // txtFechaAlta
            // 
            txtFechaAlta.BackColor = SystemColors.Window;
            txtFechaAlta.BorderStyle = BorderStyle.FixedSingle;
            txtFechaAlta.Location = new Point(500, 66);
            txtFechaAlta.Name = "txtFechaAlta";
            txtFechaAlta.Padding = new Padding(4, 0, 0, 0);
            txtFechaAlta.Size = new Size(240, 27);
            txtFechaAlta.TabIndex = 11;
            txtFechaAlta.TextAlign = ContentAlignment.MiddleLeft;
            // 
            // lblActivo
            // 
            lblActivo.AutoSize = true;
            lblActivo.Location = new Point(400, 110);
            lblActivo.Name = "lblActivo";
            lblActivo.Size = new Size(58, 20);
            lblActivo.TabIndex = 12;
            lblActivo.Text = "Activo: ";
            // 
            // txtActivo
            // 
            txtActivo.BackColor = SystemColors.Window;
            txtActivo.BorderStyle = BorderStyle.FixedSingle;
            txtActivo.Location = new Point(500, 106);
            txtActivo.Name = "txtActivo";
            txtActivo.Padding = new Padding(4, 0, 0, 0);
            txtActivo.Size = new Size(240, 27);
            txtActivo.TabIndex = 13;
            txtActivo.TextAlign = ContentAlignment.MiddleLeft;
            // 
            // lblIdCliente
            // 
            lblIdCliente.AutoSize = true;
            lblIdCliente.Location = new Point(400, 150);
            lblIdCliente.Name = "lblIdCliente";
            lblIdCliente.Size = new Size(83, 20);
            lblIdCliente.TabIndex = 14;
            lblIdCliente.Text = "N° Cliente: ";
            // 
            // txtNumeroCliente
            // 
            txtNumeroCliente.BackColor = SystemColors.Window;
            txtNumeroCliente.BorderStyle = BorderStyle.FixedSingle;
            txtNumeroCliente.Location = new Point(500, 146);
            txtNumeroCliente.Name = "txtNumeroCliente";
            txtNumeroCliente.Padding = new Padding(4, 0, 0, 0);
            txtNumeroCliente.Size = new Size(240, 27);
            txtNumeroCliente.TabIndex = 15;
            txtNumeroCliente.TextAlign = ContentAlignment.MiddleLeft;
            // 
            // gbMembresias
            // 
            gbMembresias.Controls.Add(dgvMembresias);
            gbMembresias.Location = new Point(24, 275);
            gbMembresias.Name = "gbMembresias";
            gbMembresias.Size = new Size(760, 250);
            gbMembresias.TabIndex = 2;
            gbMembresias.TabStop = false;
            gbMembresias.Text = "Membresías del Cliente";
            // 
            // dgvMembresias
            // 
            dgvMembresias.AllowUserToAddRows = false;
            dgvMembresias.AllowUserToDeleteRows = false;
            dgvMembresias.AllowUserToResizeRows = false;
            dgvMembresias.ColumnHeadersHeight = 28;
            dgvMembresias.Columns.AddRange(new DataGridViewColumn[] { colTipo, colPrecio, colDuracion, colInicio, colFin, colActivo });
            dgvMembresias.Dock = DockStyle.Fill;
            dgvMembresias.Location = new Point(3, 23);
            dgvMembresias.MultiSelect = false;
            dgvMembresias.Name = "dgvMembresias";
            dgvMembresias.ReadOnly = true;
            dgvMembresias.RowHeadersWidth = 51;
            dgvMembresias.RowTemplate.Height = 26;
            dgvMembresias.ScrollBars = ScrollBars.Vertical;
            dgvMembresias.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
            dgvMembresias.Size = new Size(754, 224);
            dgvMembresias.TabIndex = 0;
            // 
            // colTipo
            // 
            colTipo.AutoSizeMode = DataGridViewAutoSizeColumnMode.Fill;
            colTipo.DataPropertyName = "Tipo";
            colTipo.HeaderText = "Tipo";
            colTipo.MinimumWidth = 6;
            colTipo.Name = "colTipo";
            colTipo.ReadOnly = true;
            // 
            // colPrecio
            // 
            colPrecio.AutoSizeMode = DataGridViewAutoSizeColumnMode.Fill;
            colPrecio.DataPropertyName = "Precio";
            colPrecio.HeaderText = "Precio";
            colPrecio.MinimumWidth = 6;
            colPrecio.Name = "colPrecio";
            colPrecio.ReadOnly = true;
            // 
            // colDuracion
            // 
            colDuracion.AutoSizeMode = DataGridViewAutoSizeColumnMode.Fill;
            colDuracion.DataPropertyName = "DuracionMembresia";
            colDuracion.HeaderText = "Duración";
            colDuracion.MinimumWidth = 6;
            colDuracion.Name = "colDuracion";
            colDuracion.ReadOnly = true;
            // 
            // colInicio
            // 
            colInicio.AutoSizeMode = DataGridViewAutoSizeColumnMode.Fill;
            colInicio.DataPropertyName = "Inicio";
            colInicio.HeaderText = "Inicio";
            colInicio.MinimumWidth = 6;
            colInicio.Name = "colInicio";
            colInicio.ReadOnly = true;
            // 
            // colFin
            // 
            colFin.AutoSizeMode = DataGridViewAutoSizeColumnMode.Fill;
            colFin.DataPropertyName = "Fin";
            colFin.HeaderText = "Fin";
            colFin.MinimumWidth = 6;
            colFin.Name = "colFin";
            colFin.ReadOnly = true;
            // 
            // colActivo
            // 
            colActivo.AutoSizeMode = DataGridViewAutoSizeColumnMode.Fill;
            colActivo.DataPropertyName = "Activo";
            colActivo.HeaderText = "Activo";
            colActivo.MinimumWidth = 6;
            colActivo.Name = "colActivo";
            colActivo.ReadOnly = true;
            // 
            // btnCerrar
            // 
            btnCerrar.Image = Properties.Resources.Cancel;
            btnCerrar.Location = new Point(690, 531);
            btnCerrar.Name = "btnCerrar";
            btnCerrar.Size = new Size(94, 84);
            btnCerrar.TabIndex = 3;
            btnCerrar.Text = "Cerrar";
            btnCerrar.TextImageRelation = TextImageRelation.ImageAboveText;
            btnCerrar.UseVisualStyleBackColor = true;
            btnCerrar.Click += btnCerrar_Click;
            // 
            // frmClientesDetalles
            // 
            AutoScaleDimensions = new SizeF(8F, 20F);
            AutoScaleMode = AutoScaleMode.Font;
            ClientSize = new Size(808, 630);
            Controls.Add(btnCerrar);
            Controls.Add(gbMembresias);
            Controls.Add(gbDatos);
            Controls.Add(lblTitulo);
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            MinimizeBox = false;
            Name = "frmClientesDetalles";
            ShowInTaskbar = false;
            StartPosition = FormStartPosition.CenterParent;
            Text = "Detalles del Cliente";
            Load += frmClientesDetalles_Load;
            gbDatos.ResumeLayout(false);
            gbDatos.PerformLayout();
            gbMembresias.ResumeLayout(false);
            ((System.ComponentModel.ISupportInitialize)dgvMembresias).EndInit();
            ResumeLayout(false);
            PerformLayout();
        }

        #endregion

        private Label lblTitulo;
        private GroupBox gbDatos;
        private Label lblNombre;
        private Label txtNombre;
        private Label lblApellido;
        private Label txtApellido;
        private Label lblDNI;
        private Label txtDNI;
        private Label lblTelefono;
        private Label txtTelefono;
        private Label lblDomicilio;
        private Label txtDomicilio;
        private Label lblFechaAlta;
        private Label txtFechaAlta;
        private Label lblActivo;
        private Label txtActivo;
        private Label lblIdCliente;
        private Label txtNumeroCliente;
        private GroupBox gbMembresias;
        private DataGridView dgvMembresias;
        private DataGridViewTextBoxColumn colTipo;
        private DataGridViewTextBoxColumn colPrecio;
        private DataGridViewTextBoxColumn colDuracion;
        private DataGridViewTextBoxColumn colInicio;
        private DataGridViewTextBoxColumn colFin;
        private DataGridViewCheckBoxColumn colActivo;
        private Button btnCerrar;
    }
}
