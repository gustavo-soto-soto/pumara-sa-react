"use client";

import IDetalleSolicitud from "@/interfaces/IDetalleSolicitud";
import Link from "next/link";
import { Loading } from "notiflix";
import { useEffect, useState } from "react";

type Props = {
  id: string;
};

const FormDetalle = ({ id }: Props) => {
  const [solicitud, setSolicitud] = useState<IDetalleSolicitud | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        Loading.circle("Cargando detalle...");
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/solicitudes/${id}`
        );
        if (!response.ok) {
          throw new Error(
            `Error al obtener detalle solicitud: ${response.status}`
          );
        }
        const info = await response.json();

        if (!info.ok) {
          console.error("Error al obtener detalle solicitud: ", info.message);
          throw new Error(info.message);
        }

        const { data } = info;

        if (!data.detalle_display) {
          console.error(
            `Error al obtener detalle solicitud: ${response.status}`
          );
          throw new Error(
            `Error al obtener detalle solicitud: ${response.status}`
          );
        }

        const { detalle, detalle_display } = data;

        const formattedData: IDetalleSolicitud = {
          consecutivoOficio: detalle_display.consecutivo_oficio,
          documentoRespuesta: detalle_display.documento_respuesta,
          documentoInicio: detalle_display.documento_inicio,
          titulo: detalle_display.titulo_solicitud,
          descripcion: detalle_display.descripcion,
          representante: detalle_display.representante,
          observaciones: detalle_display.observaciones,
          estado: detalle_display.estado_solicitud,
          fechaIngreso: detalle_display.fecha_ingreso,
          fechaRespuesta: detalle_display.fecha_respuesta,
          fechaInicio: detalle_display.fecha_inicio,
          fechaVencimientoPublicacion:
            detalle_display.fecha_vencimiento_pub?.split("T")?.[0],
        };

        setSolicitud(formattedData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        Loading.remove();
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (!solicitud) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-auto m-auto flex flex-col justify-center gap-5">
      {!solicitud && (
        <div className="text-center text-gray-500 dark:text-gray-400">
          <p>No se encontró la solicitud con el ID proporcionado</p>
        </div>
      )}

      <div>
        <h1 className="text-2xl text-center">Detalle de solicitud: {id}</h1>
      </div>

      <div className="w-1/2 max-w-4xl m-auto bg-[#0E192C] rounded-2xl shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">
              Consecutivo de oficio
            </p>
            <p className="text-white">{solicitud?.consecutivoOficio}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">
              Documento de respuesta
            </p>
            <p className="text-white">{solicitud?.documentoRespuesta}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">
              Documento de inicio
            </p>
            <p className="text-white">{solicitud?.documentoInicio}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">Título</p>
            <p className="text-white">{solicitud?.titulo}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">Descripción</p>
            <p className="text-white">{solicitud?.descripcion}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">Representante</p>
            <p className="text-white">{solicitud?.representante}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">
              Estado de la solicitud
            </p>
            <p className="text-white">{solicitud?.estado}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">Observaciones</p>
            <p className="text-white">{solicitud?.observaciones}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">
              Fecha de ingreso
            </p>
            <p className="text-white">{solicitud?.fechaIngreso}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">
              Fecha de respuesta
            </p>
            <p className="text-white">{solicitud?.fechaRespuesta}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">Fecha de inicio</p>
            <p className="text-white">{solicitud?.fechaInicio}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-500">
              Fecha de vencimiento
            </p>
            <p className="text-white">
              {solicitud?.fechaVencimientoPublicacion}
            </p>
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <Link href={`/`}>
            <button className="bg-gray-400 px-4 py-2 rounded-2xl hover:bg-gray-100 text-gray-900 transition cursor-pointer hover:text-gray-700">
              Regresar
            </button>
          </Link>
          <button className="px-4 py-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer hover:text-white">
            <Link href={`/propuesta/${id}`} className="text-white">
              Participar
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormDetalle;
