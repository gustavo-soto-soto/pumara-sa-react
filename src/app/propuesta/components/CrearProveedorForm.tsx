import IProveedor from "@/interfaces/IProveedor";
import { Loading, Report } from "notiflix";
import { useState } from "react";

// --- Componente del formulario dentro del modal ---
type CrearProveedorProps = {
  onCancel: () => void;
  onSave: (proveedor: IProveedor) => void;
  cedula?: string;
};

const CrearProveedorForm: React.FC<CrearProveedorProps> = ({
  onCancel,
  onSave,
  cedula = "",
}) => {
  const [cedulaJuridica, setCedulaJuridica] = useState(cedula);
  const [nombreProveedor, setNombreProveedor] = useState("");
  const [representante, setRepresentante] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    try {
      Loading.circle("Guardando proveedor...");

      e.preventDefault();

      const nuevoProveedor: IProveedor = {
        cedulaJuridica,
        nombreProveedor,
        representante,
        telefono,
        correo,
      };

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/proveedores`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cedula_juridica: nuevoProveedor.cedulaJuridica,
            nombre_proveedor: nuevoProveedor.nombreProveedor,
            representante: nuevoProveedor.representante,
            telefono_contacto: nuevoProveedor.telefono,
            correo_contacto: nuevoProveedor.correo,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Error al crear el proveedor");
      }

      const data = await response.json();

      if (!data.ok) {
        throw new Error(data.message || "Error al crear el proveedor");
      }

      Report.success(
        "Proveedor creado",
        `Proveedor ${nuevoProveedor.nombreProveedor} creado exitosamente.`,
        "Aceptar"
      );

      onSave(nuevoProveedor);
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      Report.failure(
        "Error al crear proveedor",
        error instanceof Error ? error.message : "Ocurrió un error inesperado.",
        "Aceptar"
      );
      return;
    } finally {
      Loading.remove();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Cedula */}
      <div>
        <label className="block font-medium text-[#0E192C]">
          Cédula Jurídica
        </label>
        <input
          type="text"
          value={cedulaJuridica}
          onChange={(e) => setCedulaJuridica(e.target.value)}
          className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          placeholder="Ej: '3-101-900011'"
          required
          pattern="^[0-9]-[0-9]{3}-[0-9]{6}$"
          title="Formato válido: X-XXX-XXXXXX (Ej: 3-101-900011)"
        />
      </div>

      {/* Nombre */}
      <div>
        <label className="block font-medium text-[#0E192C]">
          Nombre del proveedor
        </label>
        <input
          type="text"
          value={nombreProveedor}
          onChange={(e) => setNombreProveedor(e.target.value)}
          className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          placeholder="Ej: Servicios Globales S.A."
          required
        />
      </div>

      {/* Representante */}
      <div>
        <label className="block font-medium text-[#0E192C]">
          Representante
        </label>
        <input
          type="text"
          value={representante}
          onChange={(e) => setRepresentante(e.target.value)}
          className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          placeholder="Nombre del representante"
          required
        />
      </div>

      {/* Teléfono */}
      <div>
        <label className="block font-medium text-[#0E192C]">Teléfono</label>
        <input
          type="tel"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          placeholder="Ej: 2222-3333"
          required
        />
      </div>

      {/* Correo */}
      <div>
        <label className="block font-medium text-[#0E192C]">Correo</label>
        <input
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          placeholder="correo@ejemplo.com"
          required
        />
      </div>

      {/* Botones */}
      <div className="flex justify-end space-x-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-500 rounded-lg hover:bg-gray-600 transition-all cursor-pointer"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all cursor-pointer"
        >
          Guardar
        </button>
      </div>
    </form>
  );
};

export default CrearProveedorForm;
