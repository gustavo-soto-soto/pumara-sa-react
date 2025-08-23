"use client";

import ISolicitudPublicada from "@/interfaces/ISolicitudPublicada";
import Link from "next/link";
import { Loading } from "notiflix";
import { useEffect, useState } from "react";

const TableSolicitudes = () => {
  const [solicitudes, setSolicitudes] = useState<ISolicitudPublicada[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      Loading.circle("Cargando solicitudes...");

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/solicitudes/publicadas`
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const info = await response.json();

        if (!info.ok) {
          console.error("Error fetching solicitudes:", info.message);
          return;
        }

        const { data } = info;

        const solicitudesData = data.map((solicitud: any) => ({
          consecutivo: solicitud.consecutivo_oficio,
          titulo: solicitud.titulo_solicitud,
          representante: solicitud.nombre_representante,
        }));

        setSolicitudes(solicitudesData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        Loading.remove();
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="w-full h-auto m-auto flex flex-col justify-center gap-8 overflow-x-auto">
      <h1 className="text-2xl m-auto">Solicitudes publicadas</h1>

      {solicitudes.length === 0 && !loading ? (
        <div className="text-center text-gray-500 dark:text-gray-400">
          <p>No hay solicitudes publicadas.</p>
        </div>
      ) : null}

      {solicitudes.length > 0 && (
        <div className="w-2/3 m-auto bg-[#0E192C] text-gray-500 dark:text-gray-400 rounded-lg shadow-md">
          <table className="w-full m-auto divide-y-2 divide-gray-200 dark:divide-gray-700">
            <thead className="ltr:text-left rtl:text-right bg-[#0a152b]">
              <tr className="*:font-medium *:text-gray-900 dark:*:text-white">
                <th className="px-3 py-2 whitespace-nowrap">
                  Consecutivo de solicitud
                </th>
                <th className="px-3 py-2 whitespace-nowrap">
                  Título de la solicitud
                </th>
                <th className="px-3 py-2 whitespace-nowrap">Representante</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {solicitudes.map((solicitud) => (
                <tr
                  key={solicitud.consecutivo}
                  className="*:text-gray-900 *:first:font-medium dark:*:text-white"
                >
                  <td className="px-3 py-2 whitespace-nowrap">
                    <Link
                      href={`/detalle/${solicitud.consecutivo}`}
                      className="text-blue-600 hover:underline"
                    >
                      {solicitud.consecutivo}
                    </Link>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    {solicitud.titulo}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    {solicitud.representante}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TableSolicitudes;
