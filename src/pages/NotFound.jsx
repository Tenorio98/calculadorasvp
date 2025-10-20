import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h1 className="text-6xl font-bold text-blue-600">404</h1>
      <p className="text-2xl font-semibold text-gray-800 mt-4 mb-2">
        Página Não Encontrada
      </p>
      <p className="text-gray-600 mb-6">
        Oops! A página que você está procurando não existe.
      </p>
      <Link
        to="/home"
        className="px-6 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition-colors"
      >
        Voltar para a Home
      </Link>
    </div>
  );
};

export default NotFound;