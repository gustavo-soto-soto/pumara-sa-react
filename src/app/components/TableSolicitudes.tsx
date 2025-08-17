"use client";

import ISolicitudPublicada from "@/interfaces/ISolicitudPublicada";
import { useEffect, useState } from "react";

const TableSolicitudes = () => {
  const [solicitudes, setSolicitudes] = useState<ISolicitudPublicada[]>([]);

  const prueba: ISolicitudPublicada[] = [
    {
      consecutivo: "001",
      titulo: "Solicitud de Propuesta de Desarrollo Web",
      representante: "Carlos Ramírez",
    },
    {
      consecutivo: "002",
      titulo: "Solicitud de Mantenimiento de Servidores",
      representante: "María López",
    },
    {
      consecutivo: "003",
      titulo: "Solicitud de Auditoría de Seguridad",
      representante: "Javier Morales",
    },
    {
      consecutivo: "004",
      titulo: "Solicitud de Capacitación en Ciberseguridad",
      representante: "Laura Sánchez",
    },
    {
      consecutivo: "005",
      titulo: "Solicitud de Implementación de CRM",
      representante: "Andrés Pérez",
    },
  ];


  useEffect(() => {
    
    const fetchData = async () => {
      try {
        /* const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/solicitudes`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: ISolicitudPublicada[] = await response.json(); */
        setSolicitudes(prueba);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();

  }, []);

  return (
    <div className="overflow-x-auto">
      <table className="w-3/5 m-auto divide-y-2 divide-gray-200 dark:divide-gray-700 border border-gray-400 dark:border-gray-700 bg-gradient-to-l opacity-90 from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 shadow-lg rounded-lg">
        <thead className="ltr:text-left rtl:text-right">
          <tr className="*:font-medium *:text-gray-900 dark:*:text-white">
            <th className="px-3 py-2 whitespace-nowrap">Consecutivo de solicitud</th>
            <th className="px-3 py-2 whitespace-nowrap">Título de la solicitud</th>
            <th className="px-3 py-2 whitespace-nowrap">Representante</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200 *:even:bg-gray-50 dark:divide-gray-700 dark:*:even:bg-gray-800">

          {solicitudes.map((solicitud) => (
            <tr key={solicitud.consecutivo} className="*:text-gray-900 *:first:font-medium dark:*:text-white">
              <td className="px-3 py-2 whitespace-nowrap">
                SOL{solicitud.consecutivo}
              </td>
              <td className="px-3 py-2 whitespace-nowrap">{solicitud.titulo}</td>
              <td className="px-3 py-2 whitespace-nowrap">{solicitud.representante}</td>
            </tr>
          ))}

        </tbody>
      </table>
    </div>
  );
};

export default TableSolicitudes;
