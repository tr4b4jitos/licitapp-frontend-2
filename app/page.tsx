'use client';

import React, { useState } from 'react';
import { Search, ExternalLink, Loader2 } from 'lucide-react';

interface Licitacion {
  id: number;
  Convocatoria: string;
  Descripcion: string;
  "Fecha Limite": string;
  Tipo: string;
  Modalidad: string;
  Ubicacion: string;
  Enlace: string;
}

const provincias = [
  "Todas", "Lima", "Cusco", "Arequipa", "Piura", "La Libertad", "Lambayeque",
  "Junín", "Ica", "Ancash", "Cajamarca", "Puno", "Loreto", "Huánuco",
  "San Martín", "Ucayali", "Ayacucho", "Tacna", "Moquegua", "Apurímac",
  "Amazonas", "Tumbes", "Pasco", "Huancavelica", "Madre de Dios"
];

const tiposLicitacion = ["Todos", "Bien", "Servicio", "Obra", "Consultoría"];

export default function LicitacionesApp() {
  const [palabrasClave, setPalabrasClave] = useState("");
  const [tipoLicitacion, setTipoLicitacion] = useState("Todos");
  const [provincia, setProvincia] = useState("Todas");
  const [paginas, setPaginas] = useState(2);
  const [isLoading, setIsLoading] = useState(false);
  const [resultados, setResultados] = useState<Licitacion[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    setIsLoading(true);
    setHasSearched(true);

    // Simular llamada API
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Datos de demostración
    const mockData: Licitacion[] = [
      {
        id: 1,
        Convocatoria: "Adquisición de Software de Gestión",
        Descripcion: "Contratación de software para la gestión administrativa y financiera de la entidad, incluyendo módulos de contabilidad, recursos humanos y logística.",
        "Fecha Limite": "2025-11-15",
        Tipo: "Bien",
        Modalidad: "Licitación Pública",
        Ubicacion: "Lima",
        Enlace: "https://www.gob.pe/seace"
      },
      {
        id: 2,
        Convocatoria: "Servicio de Consultoría en TI",
        Descripcion: "Consultoría especializada para la implementación de sistemas de información y transformación digital en entidades públicas.",
        "Fecha Limite": "2025-11-20",
        Tipo: "Consultoría",
        Modalidad: "Concurso Público",
        Ubicacion: "Cusco",
        Enlace: "https://www.gob.pe/seace"
      },
      {
        id: 3,
        Convocatoria: "Señalización Vial Urbana",
        Descripcion: "Suministro e instalación de señalización vial horizontal y vertical para mejora de la seguridad vial en zonas urbanas.",
        "Fecha Limite": "2025-11-25",
        Tipo: "Obra",
        Modalidad: "Adjudicación Simplificada",
        Ubicacion: "Arequipa",
        Enlace: "https://www.gob.pe/seace"
      },
      {
        id: 4,
        Convocatoria: "Análisis de Datos Estadísticos",
        Descripcion: "Servicio de análisis y procesamiento de datos estadísticos para estudios de impacto social y económico.",
        "Fecha Limite": "2025-12-01",
        Tipo: "Servicio",
        Modalidad: "Comparación de Precios",
        Ubicacion: "Lima",
        Enlace: "https://www.gob.pe/seace"
      },
      {
        id: 5,
        Convocatoria: "Mantenimiento de Equipos Médicos",
        Descripcion: "Servicio integral de mantenimiento preventivo y correctivo de equipos médicos hospitalarios.",
        "Fecha Limite": "2025-11-30",
        Tipo: "Servicio",
        Modalidad: "Licitación Pública",
        Ubicacion: "Piura",
        Enlace: "https://www.gob.pe/seace"
      }
    ];

    setResultados(mockData);
    setIsLoading(false);
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 via-blue-600 to-blue-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            🔍 Alertas de Licitaciones - Perú Contrata
          </h1>
          <p className="text-lg sm:text-xl text-blue-50">
            Encuentra oportunidades de negocio con el Estado peruano
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Filter Panel */}
        <div className="bg-white rounded-lg shadow-xl border border-blue-200 mb-8 p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Keywords */}
            <div className="md:col-span-2">
              <label htmlFor="keywords" className="block text-sm font-medium text-gray-700 mb-2">
                Palabras clave
              </label>
              <input
                id="keywords"
                type="text"
                placeholder="Ej: software, datos, TI, señalización..."
                value={palabrasClave}
                onChange={(e) => setPalabrasClave(e.target.value)}
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            {/* Tender Type */}
            <div>
              <label htmlFor="tipo" className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de licitación
              </label>
              <select
                id="tipo"
                value={tipoLicitacion}
                onChange={(e) => setTipoLicitacion(e.target.value)}
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                {tiposLicitacion.map((tipo) => (
                  <option key={tipo} value={tipo}>{tipo}</option>
                ))}
              </select>
            </div>

            {/* Province */}
            <div>
              <label htmlFor="provincia" className="block text-sm font-medium text-gray-700 mb-2">
                Provincia
              </label>
              <select
                id="provincia"
                value={provincia}
                onChange={(e) => setProvincia(e.target.value)}
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                {provincias.map((prov) => (
                  <option key={prov} value={prov}>{prov}</option>
                ))}
              </select>
            </div>

            {/* Pages */}
            <div>
              <label htmlFor="paginas" className="block text-sm font-medium text-gray-700 mb-2">
                Páginas a buscar
              </label>
              <input
                id="paginas"
                type="number"
                min="1"
                max="10"
                value={paginas}
                onChange={(e) => setPaginas(Number(e.target.value))}
                className="w-full px-4 py-2 border border-blue-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            {/* Search Button */}
            <div className="md:col-span-2 flex justify-center">
              <button
                onClick={handleSearch}
                disabled={isLoading}
                className="w-full md:w-auto px-8 py-3 text-lg bg-blue-900 hover:bg-blue-800 disabled:bg-blue-400 text-white font-semibold rounded-md transition-colors duration-200 flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Buscando...
                  </>
                ) : (
                  <>
                    <Search className="mr-2 h-5 w-5" />
                    Buscar licitaciones
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-lg shadow-xl border border-blue-200 p-12 text-center">
            <Loader2 className="h-12 w-12 animate-spin text-blue-900 mx-auto mb-4" />
            <p className="text-lg text-gray-700">
              Buscando licitaciones... (esto puede tardar unos segundos)
            </p>
          </div>
        )}

        {/* Results Table - Desktop */}
        {!isLoading && hasSearched && resultados.length > 0 && (
          <div className="bg-white rounded-lg shadow-xl border border-blue-200 overflow-hidden">
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-50 border-b border-blue-200">
                  <tr>
                    <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700">#</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700">Convocatoria</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700">Descripción</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700">Fecha Límite</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700">Tipo</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700">Modalidad</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700">Ubicación</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold text-gray-700">Enlace</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100">
                  {resultados.map((licitacion, index) => (
                    <tr key={licitacion.id} className="hover:bg-blue-50 transition-colors duration-150">
                      <td className="px-4 py-4 text-sm text-gray-700">{index + 1}</td>
                      <td className="px-4 py-4 text-sm font-medium text-gray-900">
                        {licitacion.Convocatoria}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700 max-w-xs">
                        {truncateText(licitacion.Descripcion, 120)}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700 whitespace-nowrap">
                        {licitacion["Fecha Limite"]}
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-900">
                          {licitacion.Tipo}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700">{licitacion.Modalidad}</td>
                      <td className="px-4 py-4 text-sm text-gray-700">{licitacion.Ubicacion}</td>
                      <td className="px-4 py-4 text-sm">
                        <a
                          href={licitacion.Enlace}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-blue-900 hover:text-blue-700 font-medium transition-colors duration-150"
                        >
                          Ver página
                          <ExternalLink className="ml-1 h-4 w-4" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden divide-y divide-blue-100">
              {resultados.map((licitacion, index) => (
                <div key={licitacion.id} className="p-4 hover:bg-blue-50">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold text-gray-700">#{index + 1}</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-900">
                      {licitacion.Tipo}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{licitacion.Convocatoria}</h3>
                  <p className="text-sm text-gray-700 mb-3">{truncateText(licitacion.Descripcion, 120)}</p>
                  <div className="space-y-1 text-sm text-gray-700 mb-3">
                    <p><span className="font-medium">Fecha Límite:</span> {licitacion["Fecha Limite"]}</p>
                    <p><span className="font-medium">Modalidad:</span> {licitacion.Modalidad}</p>
                    <p><span className="font-medium">Ubicación:</span> {licitacion.Ubicacion}</p>
                  </div>
                  <a
                    href={licitacion.Enlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-900 hover:text-blue-700 font-medium transition-colors duration-150"
                  >
                    Ver página
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && hasSearched && resultados.length === 0 && (
          <div className="bg-white rounded-lg shadow-xl border border-blue-200 p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No se encontraron licitaciones</h3>
            <p className="text-gray-700">
              No se encontraron licitaciones con esos filtros. Intenta con otras palabras clave.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}