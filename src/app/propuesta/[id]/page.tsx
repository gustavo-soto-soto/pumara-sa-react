interface PageProps {
  params: Promise< {
    id: string
  }>;
}

export default async function Page( {params}: PageProps) {

  const {id}  = await params;

  if (!id) {
    return (
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <h1>Error: ID no proporcionado</h1>
      </div>
    );
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1>Nueva propuesta para solicitud: {id}</h1>
    </div>
  );
}


