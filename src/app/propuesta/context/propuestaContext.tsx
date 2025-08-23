"use client";

import IDesglose from "@/interfaces/IDesglose";
import IProveedor from "@/interfaces/IProveedor";
import React, { createContext, useContext, useState } from "react";

interface PropuestaContextType {
  desglosesPropuesta: IDesglose[];
  proveedorPropuesta: IProveedor | null;
  addProveedorPropuesta: (newProveedor: IProveedor) => void;
  addDesglosePropuesta: (newDesglose: IDesglose) => void;
}

const PropuestaContext = createContext<PropuestaContextType | undefined>(
  undefined
);

export const PropuestaProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [proveedorPropuesta, setProveedorPropuesta] = useState<IProveedor | null>(null);
  const [desglosesPropuesta, setDesglosesPropuesta] = useState<IDesglose[]>([]);

  const addProveedorPropuesta = (newProveedor: IProveedor) => {
    setProveedorPropuesta(newProveedor);
  };

  const addDesglosePropuesta = (newDesglose: IDesglose) => {
    setDesglosesPropuesta((prev) => [...prev, newDesglose]);
  };

  return (
    <PropuestaContext.Provider
      value={{ proveedorPropuesta, addProveedorPropuesta, desglosesPropuesta, addDesglosePropuesta }}
    >
      {children}
    </PropuestaContext.Provider>
  );
};

export const usePropuesta = () => {
  const context = useContext(PropuestaContext);
  if (!context)
    throw new Error("usePropuesta dmust be used within a PropuestaProvider");
  return context;
};
