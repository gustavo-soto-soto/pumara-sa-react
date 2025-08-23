"use client"

import ISolicitudPublicada from "@/interfaces/ISolicitudPublicada";
import { Loading, Report } from "notiflix";
import { useState } from "react";

export default function SolicitudesProveedor() {
  const [id, setId] = useState<string>("");
  const [solicitudes, setSolicitudes] = useState<ISolicitudPublicada[] | null>(null);
  const [message, setMessage] = useState<string>("");

  const getSolicitudes = async () => {
    if (!id) return;

    try {
      setMessage("");
      Loading.circle("Buscando solicitudes...");
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/proveedores/${id}/participaciones`);
      if (!response.ok) {
        Loading.remove();
        Report.info("Atención", "Proveedor no existe", "Cerrar");
        setMessage("Proveedor no existe")
        throw new Error("Error al obtener las solicitudes");
      }
      const info = await response.json();

      if (!info.ok) {
        Loading.remove();
        Report.info("Atención", "Proveedor no existe", "Cerrar");
        setMessage("Proveedor no existe");
        throw new Error(info.message);
      }

      const { data } = info;

      if (!data || data.length === 0) {
        Report.info("Atención", "Datos no encontrados", "Cerrar");
        setMessage("Datos no encontrados");
        throw new Error("Datos no encontrados");
      }

      const solicitudesProveedor: ISolicitudPublicada[] = data.map((solicitud: any) => ({
        consecutivo: solicitud.consecutivo_solicitud,
        titulo: solicitud.titulo_solicitud,
        representante: solicitud.nombre_representante,
      }));

      setSolicitudes(solicitudesProveedor);

    } catch (error) {
      console.error("Error fetching solicitudes:", error);
      setSolicitudes(null);
    } finally {
      Loading.remove();
    }
  }
  
  return (
    <div className="min-h-screen flex justify-center items-center bg-transparent p-6 main-container mt-12">
      <div className="w-full h-3/5 max-w-2xl bg-[#0E192C] rounded-2xl shadow-md p-6 space-y-4">
        <h2 className="text-xl font-bold text-white border-b pb-2">
          Consultar solicitudes por proveedor
        </h2>

        <div className="flex space-x-4 gap-2">
          <input
            type="text"
            placeholder="Ingrese cédula jurídica"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="bg-gray-300 flex-1 border rounded-lg p-3 text-sm outline-0 focus:border-blue-500 transition text-gray-900 border-none shadow-md"
          />
          <button
            onClick={getSolicitudes}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 cursor-pointer"
            disabled={!id.trim()}
          >
            Buscar
          </button>
        </div>

        {message && <p className="text-red-600 font-medium">{message}</p>}

        {solicitudes && solicitudes.length > 0 && (
          <div className="mt-4 bg-[#0a152b] p-4 rounded-lg w-full">
            <h3 className="text-lg font-semibold text-white mb-2">
              Solicitudes encontradas:
            </h3>
            <ul className="divide-y divide-gray-200 border-t border-b">
              {solicitudes.map((sol, idx) => (
                <li key={idx} className="py-2">
                  <p className="text-gray-200 text-lg">Consecutivo: {sol.consecutivo}</p>
                  <p className="text-gray-300 text-md">Título: {sol.titulo}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
