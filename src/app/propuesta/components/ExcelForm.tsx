"use client";

import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import { Loading, Report } from "notiflix";
import { useRouter } from "next/navigation";
import { usePropuesta } from "../context/propuestaContext";
import { useState } from "react";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

type Props = {
  id: string; // id de la solicitud
};

const ExcelForm = ({ id }: Props) => {
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();

  const { addDesglosePropuesta } = usePropuesta();

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      Loading.circle("Cargando archivo...");
      const file = event.target.files?.[0];

      const formData = new FormData();
      formData.append("file", file as Blob);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/participaciones/excel`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        const info = await response.json();
        if (info.data) {
          const { desgloses } = info.data;
          desgloses.forEach((desglose: any) => addDesglosePropuesta(desglose));
          Report.success(
            "Éxito",
            "Archivo cargado correctamente",
            "Cerrar",
            () => {
              router.push(`/propuesta/${id}`);
            }
          );
        }
      }
    } catch (error) {
      Report.failure("Error", "No se pudo cargar el archivo.", "Cerrar");
    } finally {
      setFile(null);
      Loading.remove();
    }
  };

  return (
    <div className="max-w-4xl mb-5 bg-[#0a152b] p-5 rounded-lg shadow-md w-full">
      <div className="border-b border-gray-300 p-2">
        <h1 className="font-medium text-white">
          Cargar excel con propuestas
        </h1>
      </div>

      <div className="w-full flex flex-col items-center justify-start gap-5 p-5 m-2">
        <Button
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          startIcon={<FileUploadIcon />}
          sx={{
            width: "50%",
            margin: "0 auto",
            textTransform: "none",
            backgroundColor: "#0d542b",
            "&:hover": { backgroundColor: "#032e15" },
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          CARGAR EXCEL
          <VisuallyHiddenInput
            type="file"
            value={file ? file.name : ""}
            onChange={handleUpload}
            accept=".xlsx, .xls"
          />
        </Button>
        <p className="text-gray-400 text-justify text-sm">
          Debe incluir una línea por desglose con las columnas Mes, Año, Horas,
          Monto, IVA (13% del monto), Total (monto + IVA), Observaciones,
          Porcentaje de cobro.
        </p>
      </div>
    </div>
  );
};

export default ExcelForm;
