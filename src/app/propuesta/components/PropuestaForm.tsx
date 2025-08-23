"use client";

import IProveedor from "@/interfaces/IProveedor";
import { useEffect, useState } from "react";
import CrearProveedorForm from "./CrearProveedorForm";
import { Confirm, Loading, Report } from "notiflix";
import IDesglose from "@/interfaces/IDesglose";
import { Box } from "@mui/material";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import AddIcon from "@mui/icons-material/Add";
import Link from "next/link";
import meses from "@/helpers/meses";
import { usePropuesta } from "../context/propuestaContext";

type Props = {
  id: string; // id de la solicitud
};

const PropuestaForm = ({ id }: Props) => {
  const {
    proveedorPropuesta,
    addProveedorPropuesta,
    desglosesPropuesta,
    addDesglosePropuesta,
  } = usePropuesta();

  const [cedulaJuridica, setCedulaJuridica] = useState<string>("");
  const [proveedor, setProveedor] = useState<IProveedor | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [desgloses, setDesgloses] = useState<IDesglose[]>([]);

  //tabs
  const [currentTab, setCurrentTab] = useState<number>(0);
  const handleChangeTab = (event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  const getProveedor = async () => {
    try {
      Loading.circle("Buscando proveedor...");
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/proveedores/${cedulaJuridica}`
      );

      if (!response.ok) {
        Loading.remove();
        Confirm.show(
          "Proveedor no encontrado",
          `No se encontró un proveedor con la cédula ${cedulaJuridica}. ¿Desea crear uno nuevo?`,
          "Sí",
          "No",
          () => setShowModal(true), // Aceptar
          () => setShowModal(false), // Cancelar
          {
            width: "400px",
            borderRadius: "8px",
            titleColor: "#333",
            okButtonBackground: "#007bff",
            okButtonColor: "#fff",
            cancelButtonBackground: "#ccc",
            cancelButtonColor: "#333",
          }
        );
        return;
      }

      const info = await response.json();

      const { data } = info;

      const proveedorData: IProveedor = {
        cedulaJuridica: data.cedula_juridica,
        nombreProveedor: data.nombre_proveedor,
        representante: data.representante,
        telefono: data.telefono_contacto,
        correo: data.correo_contacto,
      };

      setProveedor(proveedorData);
      addProveedorPropuesta(proveedorData);
    } catch (error) {
      console.error("Error al buscar proveedor:", error);
      setProveedor(null);
      return;
    } finally {
      Loading.remove();
    }
  };

  const postProveedor = (nuevoProveedor: IProveedor) => {
    setProveedor(nuevoProveedor);
    addProveedorPropuesta(nuevoProveedor);
    setShowModal(false);
  };

  const addDesglose = () => {
    const newDesglose: IDesglose = {
      mes: 1,
      anio: new Date().getFullYear(),
      horas: 0,
      monto: 0,
      iva: 0,
      total: 0,
      observaciones: "",
      porcentaje_cobro: 0,
    };

    setDesgloses([...desgloses, newDesglose]);
    setCurrentTab(desgloses.length);
  };

  const updateDesglose = (
    index: number,
    field: keyof IDesglose,
    value: string
  ) => {
    const updatedDesgloses = [...desgloses];
    const desglose = { ...updatedDesgloses[index] };

    if (["horas", "monto", "mes", "anio", "porcentajeCobro"].includes(field)) {
      const numericValue = Math.max(0, Number(value) || 0);
      (desglose as any)[field] = numericValue;
    } else {
      (desglose as any)[field] = value;
    }

    const horas = Number(desglose.horas) || 0;
    const monto = Number(desglose.monto) || 0;
    const subtotal = horas * monto;

    desglose.iva = parseFloat((subtotal * 0.13).toFixed(2));
    desglose.total = parseFloat((subtotal + desglose.iva).toFixed(2));

    updatedDesgloses[index] = desglose;
    setDesgloses(updatedDesgloses);
  };

  const validateDesgloses = (): boolean => {
    for (const desglose of desgloses) {
      if (
        desglose.anio <= 0 ||
        desglose.horas <= 0 ||
        desglose.monto <= 0 ||
        desglose.porcentaje_cobro < 0 ||
        desglose.porcentaje_cobro > 100
      ) {
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    try {
      e.preventDefault();

      if (!validateDesgloses()) {
        Report.info(
          "Error de validación",
          "Todos los datos son requeridos y deben ser válidos. Verifique los desgloses.",
          "Aceptar"
        );
        return;
      }

      Loading.circle("Guardando participación...");

      const body = {
        consecutivo_oficio: id,
        cedula_juridica: proveedor?.cedulaJuridica,
        desgloses: desgloses.map((d) => ({
          mes: d.mes,
          anio: d.anio,
          horas: d.horas,
          monto: d.monto,
          iva: d.iva,
          total: d.total,
          observaciones: d.observaciones,
          porcentaje_cobro: d.porcentaje_cobro,
        })),
      };

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/participaciones`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        }
      );

      if (!response.ok) {
        throw new Error("Error al guardar la participación");
      }

      const info = await response.json();

      if (!info.ok) {
        throw new Error(info.message || "Error al crear el proveedor");
      }

      const { data } = info;

      Report.success(
        "Participación guardada",
        `Participación ${data.id_participacion} creada exitosamente.`,
        "Aceptar"
      );

      //onSave(nuevoProveedor);
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      Report.failure(
        "Error al crear participación",
        error instanceof Error ? error.message : "Ocurrió un error inesperado.",
        "Aceptar"
      );
      return;
    } finally {
      Loading.remove();
    }
  };

  useEffect(() => {
    //si hay proveedor y desgloses en el contexto, actualizar el estado local

    if (proveedorPropuesta) {
      setProveedor(proveedorPropuesta);
    }
    if (desglosesPropuesta.length > 0) {
      setDesgloses(desglosesPropuesta);
    }
  }, [proveedorPropuesta, desglosesPropuesta]);

  return (
    <div className="p-6 min-w-2xl max-w-4xl mx-auto bg-[#0E192C] shadow-md rounded-lg">
      <h2 className="text-xl text-white font-bold mb-4">
        Propuesta de Solicitud {id}
      </h2>

      <div className="space-y-4">
        {!proveedor && (
          <div>
            <label className="block font-medium text-white mb-2">
              Cédula Jurídica proveedor
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={cedulaJuridica}
                onChange={(e) => setCedulaJuridica(e.target.value)}
                className="bg-gray-300 flex-1 border rounded-lg p-3 text-sm outline-0 focus:border-blue-500 transition text-gray-900 border-none shadow-md"
                placeholder="Ej: '3-101-900011'"
                required
                pattern="^[0-9]-[0-9]{3}-[0-9]{6}$"
                title="Formato válido: X-XXX-XXXXXX (Ej: 3-101-900011)"
              />
              <button
                onClick={getProveedor}
                disabled={!cedulaJuridica.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:shadow-lg transition cursor-pointer disabled:opacity-50"
              >
                Buscar
              </button>
            </div>
          </div>
        )}
        {proveedor && (
          <div className="p-4 bg-gray-100 rounded-lg text-[#0E192C]">
            <p>
              <span className="font-semibold">Cédula:</span>{" "}
              {proveedor.cedulaJuridica}
            </p>
            <p>
              <span className="font-semibold">Proveedor:</span>{" "}
              {proveedor.nombreProveedor}
            </p>
          </div>
        )}
      </div>

      {/* Modal para crear proveedor */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#0e192cc7] z-50">
          <div className="min-w-xl bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-lg font-bold mb-4 text-[#0E192C]">
              Crear Proveedor
            </h3>
            <CrearProveedorForm
              onCancel={() => setShowModal(false)}
              onSave={postProveedor}
              cedula={cedulaJuridica}
            />
          </div>
        </div>
      )}

      {proveedor && (
        <div className="max-w-4xl flex flex-col gap-8 mt-6 p-4 bg-[#0a152b] rounded-lg">
          <div className="w-full flex justify-between">
            <button
              onClick={addDesglose}
              className="flex gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:shadow-lg transition cursor-pointer disabled:opacity-50"
            >
              <span>Nuevo desglose</span>
              <AddIcon />
            </button>

            <button className="flex gap-2 px-4 py-2 bg-green-900 text-white rounded-lg hover:bg-green-950 hover:shadow-lg transition cursor-pointer disabled:opacity-50">
              <Link href={`/propuesta/${id}/excel`}>
                <span>Cargar excel</span>
              </Link>
            </button>
          </div>

          {desgloses.length > 0 && (
            <Box
              sx={{
                width: "100%",
                typography: "body1",
                backgroundColor: "#f3f4f6",
                borderRadius: "8px",
                padding: "2px",
              }}
            >
              <TabContext value={currentTab}>
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <TabList
                    onChange={handleChangeTab}
                    variant="scrollable"
                    scrollButtons
                    allowScrollButtonsMobile
                    sx={{ overflowX: "auto", color: "#0E192C" }}
                  >
                    {desgloses.map((d, index) => (
                      <Tab label={`Desglose ${index + 1}`} value={index} />
                    ))}
                  </TabList>
                </Box>

                {desgloses.map((d, index) => (
                  <TabPanel value={index} key={index}>
                    <div
                      key={index}
                      className="max-w-2xl min-w-2xl border p-4 mb-3 rounded-lg space-y-2 bg-transparent"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-2">
                          <label className="font-medium text-[#0E192C]">
                            Mes
                          </label>
                          <select
                            onChange={(e) =>
                              updateDesglose(index, "mes", e.target.value)
                            }
                            className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                          >
                            {meses.map((mes, index) => (
                              <option key={index} value={index}>
                                {mes}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-medium text-[#0E192C]">
                            Año
                          </label>
                          <input
                            type="number"
                            value={d.anio}
                            onChange={(e) =>
                              updateDesglose(index, "anio", e.target.value)
                            }
                            className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-medium text-[#0E192C]">
                            Horas
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={d.horas === 0 ? "" : d.horas}
                            onChange={(e) =>
                              updateDesglose(index, "horas", e.target.value)
                            }
                            className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-medium text-[#0E192C]">
                            Monto (₡)
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={d.monto === 0 ? "" : d.monto}
                            onChange={(e) =>
                              updateDesglose(index, "monto", e.target.value)
                            }
                            className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-medium text-[#0E192C]">
                            IVA (13%)
                          </label>

                          <input
                            type="text"
                            value={d.iva.toFixed(2)}
                            disabled
                            className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-medium text-[#0E192C]">
                            Total
                          </label>
                          <input
                            type="text"
                            value={d.total.toFixed(2)}
                            disabled
                            className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-medium text-[#0E192C]">
                            Porcentaje de cobro (%)
                          </label>
                          <input
                            type="number"
                            value={
                              d.porcentaje_cobro === 0 ? "" : d.porcentaje_cobro
                            }
                            min="0"
                            max="100"
                            onChange={(e) =>
                              updateDesglose(
                                index,
                                "porcentaje_cobro",
                                e.target.value
                              )
                            }
                            className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="font-medium text-[#0E192C]">
                          Observaciones
                        </label>
                        <textarea
                          value={d.observaciones}
                          onChange={(e) =>
                            updateDesglose(
                              index,
                              "observaciones",
                              e.target.value
                            )
                          }
                          className="w-full shadow-md border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                        />
                      </div>
                    </div>
                  </TabPanel>
                ))}
              </TabContext>
            </Box>
          )}
        </div>
      )}
      <div className="w-full flex justify-between gap-4 mt-6 p-2 bg-[#0a152b] rounded-lg">
        <Link href={`/detalle/${id}`}>
          <button className="bg-gray-400 px-4 py-2 rounded-md hover:bg-gray-100 text-gray-900 transition cursor-pointer hover:text-gray-700">
            Cancelar
          </button>
        </Link>
        <button
          onClick={handleSubmit}
          disabled={!proveedor || desgloses.length === 0}
          className="flex gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 hover:shadow-lg transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Confirmar</span>
        </button>
      </div>
    </div>
  );
};

export default PropuestaForm;
