import Image from "next/image"
import Link from "next/link"

const Header = () => {
  return (
    <div className="w-full h-16 flex items-center justify-between p-5 bg-[#0e192c] text-white fixed top-0 z-50">
      <div className="flex items-center space-x-4">
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="Logo Pumara SA"
            width={50}
            height={50}
            className="rounded-full cursor-pointer"
          />
        </Link>
        <span className="text-gray-200">PUMARA S.A</span>
      </div>
      <nav>
        <ul className="flex space-x-12 mr-10">
          <li>
            <a href="/" className="hover:underline">Solicitudes publicadas</a>
          </li>
          <li>
            <a href="/participacion" className="hover:underline">Participaciones</a>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Header