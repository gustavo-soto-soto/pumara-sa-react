import PropuestaForm from "../components/PropuestaForm";

interface PageProps {
  params: Promise< {
    id: string
  }>;
}

export default async function Page( {params}: PageProps) {

  const {id}  = await params;

  if (!id) {
    return (
      <div className="main-container min-h-screen flex flex-col items-center justify-center gap-5 p-5 mt-16">
        <h1>Error: ID no proporcionado</h1>
      </div>
    );
  }

  return (
    <div className="main-container min-h-screen flex flex-col items-center justify-center gap-5 p-5 mt-16">
    <PropuestaForm id={id} />
    </div>
  );
}


