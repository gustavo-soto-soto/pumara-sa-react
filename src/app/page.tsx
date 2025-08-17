import TableSolicitudes from "./components/TableSolicitudes";

export default function Home() {
  return (
    <div className="main-container min-h-screen grid grid-cols-1 justify-center">
      <h1 className="mb-5 m-auto">Solicitudes publicadas</h1>

      <TableSolicitudes />
    </div>
  );
}
