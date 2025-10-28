"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, ExternalLink, Loader2 } from "lucide-react"

interface Licitacion {
  id: number
  Convocatoria: string
  Descripcion: string
  "Fecha Limite": string
  Tipo: string
  Modalidad: string
  Ubicacion: string
  Enlace: string
}

const provincias = [
  "Todas",
  "Lima",
  "Cusco",
  "Arequipa",
  "Piura",
  "La Libertad",
  "Lambayeque",
  "Junín",
  "Ica",
  "Ancash",
  "Cajamarca",
  "Puno",
  "Loreto",
  "Huánuco",
  "San Martín",
  "Ucayali",
  "Ayacucho",
  "Tacna",
  "Moquegua",
  "Apurímac",
  "Amazonas",
  "Tumbes",
  "Pasco",
  "Huancavelica",
  "Madre de Dios",
]

export default function LicitacionesPage() {
  const [palabrasClave, setPalabrasClave] = useState("")
  const [tipoLicitacion, setTipoLicitacion] = useState("Todos")
  const [provincia, setProvincia] = useState("Todas")
  const [paginas, setPaginas] = useState(2)
  const [isLoading, setIsLoading] = useState(false)
  const [resultados, setResultados] = useState<Licitacion[]>([])
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async () => {
    setIsLoading(true)
    setHasSearched(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock data for demonstration
    const mockData: Licitacion[] = [
      {
        id: 1,
        Convocatoria: "Adquisición de Software de Gestión",
        Descripcion:
          "Contratación de software para la gestión administrativa y financiera de la entidad, incluyendo módulos de contabilidad, recursos humanos y logística.",
        "Fecha Limite": "2025-11-15",
        Tipo: "Bien",
        Modalidad: "Licitación Pública",
        Ubicacion: "Lima",
        Enlace: "https://www.gob.pe/seace",
      },
      {
        id: 2,
        Convocatoria: "Servicio de Consultoría en TI",
        Descripcion:
          "Consultoría especializada para la implementación de sistemas de información y transformación digital en entidades públicas.",
        "Fecha Limite": "2025-11-20",
        Tipo: "Consultoría",
        Modalidad: "Concurso Público",
        Ubicacion: "Cusco",
        Enlace: "https://www.gob.pe/seace",
      },
      {
        id: 3,
        Convocatoria: "Señalización Vial Urbana",
        Descripcion:
          "Suministro e instalación de señalización vial horizontal y vertical para mejora de la seguridad vial en zonas urbanas.",
        "Fecha Limite": "2025-11-25",
        Tipo: "Obra",
        Modalidad: "Adjudicación Simplificada",
        Ubicacion: "Arequipa",
        Enlace: "https://www.gob.pe/seace",
      },
      {
        id: 4,
        Convocatoria: "Análisis de Datos Estadísticos",
        Descripcion:
          "Servicio de análisis y procesamiento de datos estadísticos para estudios de impacto social y económico.",
        "Fecha Limite": "2025-12-01",
        Tipo: "Servicio",
        Modalidad: "Comparación de Precios",
        Ubicacion: "Lima",
        Enlace: "https://www.gob.pe/seace",
      },
    ]

    setResultados(mockData)
    setIsLoading(false)
  }

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + "..."
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-institutional-blue to-institutional-light">
      {/* Header */}
      <header className="bg-gradient-to-r from-institutional-blue via-institutional-medium to-institutional-light py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 text-balance">
            🔍 Alertas de Licitaciones - Perú Contrata
          </h1>
          <p className="text-lg sm:text-xl text-institutional-light/90 text-balance">
            Encuentra oportunidades de negocio con el Estado peruano
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Filter Panel */}
        <Card className="mb-8 shadow-lg border-institutional-border">
          <CardContent className="p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Keywords */}
              <div className="md:col-span-2">
                <label htmlFor="keywords" className="block text-sm font-medium text-institutional-text mb-2">
                  Palabras clave
                </label>
                <Input
                  id="keywords"
                  type="text"
                  placeholder="Ej: software, datos, TI, señalización..."
                  value={palabrasClave}
                  onChange={(e) => setPalabrasClave(e.target.value)}
                  className="w-full border-institutional-border focus:ring-institutional-blue focus:border-institutional-blue"
                />
              </div>

              {/* Tender Type */}
              <div>
                <label htmlFor="tipo" className="block text-sm font-medium text-institutional-text mb-2">
                  Tipo de licitación
                </label>
                <Select value={tipoLicitacion} onValueChange={setTipoLicitacion}>
                  <SelectTrigger className="w-full border-institutional-border">
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Todos">Todos</SelectItem>
                    <SelectItem value="Bien">Bien</SelectItem>
                    <SelectItem value="Servicio">Servicio</SelectItem>
                    <SelectItem value="Obra">Obra</SelectItem>
                    <SelectItem value="Consultoría">Consultoría</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Province */}
              <div>
                <label htmlFor="provincia" className="block text-sm font-medium text-institutional-text mb-2">
                  Provincia
                </label>
                <Select value={provincia} onValueChange={setProvincia}>
                  <SelectTrigger className="w-full border-institutional-border">
                    <SelectValue placeholder="Seleccionar provincia" />
                  </SelectTrigger>
                  <SelectContent>
                    {provincias.map((prov) => (
                      <SelectItem key={prov} value={prov}>
                        {prov}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Pages */}
              <div>
                <label htmlFor="paginas" className="block text-sm font-medium text-institutional-text mb-2">
                  Páginas a buscar
                </label>
                <Input
                  id="paginas"
                  type="number"
                  min="1"
                  max="10"
                  value={paginas}
                  onChange={(e) => setPaginas(Number(e.target.value))}
                  className="w-full border-institutional-border focus:ring-institutional-blue focus:border-institutional-blue"
                />
              </div>

              {/* Search Button */}
              <div className="md:col-span-2 flex justify-center">
                <Button
                  onClick={handleSearch}
                  disabled={isLoading}
                  className="w-full md:w-auto px-8 py-6 text-lg bg-institutional-blue hover:bg-institutional-blue-dark text-white font-semibold transition-colors duration-200"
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
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <Card className="shadow-lg border-institutional-border">
            <CardContent className="p-12 text-center">
              <Loader2 className="h-12 w-12 animate-spin text-institutional-blue mx-auto mb-4" />
              <p className="text-lg text-institutional-text">
                Buscando licitaciones... (esto puede tardar unos segundos)
              </p>
            </CardContent>
          </Card>
        )}

        {/* Results Table */}
        {!isLoading && hasSearched && resultados.length > 0 && (
          <Card className="shadow-lg border-institutional-border overflow-hidden">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-institutional-light border-b border-institutional-border">
                    <tr>
                      <th className="px-4 py-4 text-left text-sm font-semibold text-institutional-text">#</th>
                      <th className="px-4 py-4 text-left text-sm font-semibold text-institutional-text">
                        Convocatoria
                      </th>
                      <th className="px-4 py-4 text-left text-sm font-semibold text-institutional-text">Descripción</th>
                      <th className="px-4 py-4 text-left text-sm font-semibold text-institutional-text">
                        Fecha Límite
                      </th>
                      <th className="px-4 py-4 text-left text-sm font-semibold text-institutional-text">Tipo</th>
                      <th className="px-4 py-4 text-left text-sm font-semibold text-institutional-text">Modalidad</th>
                      <th className="px-4 py-4 text-left text-sm font-semibold text-institutional-text">Ubicación</th>
                      <th className="px-4 py-4 text-left text-sm font-semibold text-institutional-text">Enlace</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-institutional-border">
                    {resultados.map((licitacion, index) => (
                      <tr
                        key={licitacion.id}
                        className="hover:bg-institutional-light/30 transition-colors duration-150"
                      >
                        <td className="px-4 py-4 text-sm text-institutional-text">{index + 1}</td>
                        <td className="px-4 py-4 text-sm font-medium text-institutional-text">
                          {licitacion.Convocatoria}
                        </td>
                        <td className="px-4 py-4 text-sm text-institutional-text max-w-xs">
                          {truncateText(licitacion.Descripcion, 120)}
                        </td>
                        <td className="px-4 py-4 text-sm text-institutional-text whitespace-nowrap">
                          {licitacion["Fecha Limite"]}
                        </td>
                        <td className="px-4 py-4 text-sm text-institutional-text">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-institutional-light text-institutional-blue">
                            {licitacion.Tipo}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-institutional-text">{licitacion.Modalidad}</td>
                        <td className="px-4 py-4 text-sm text-institutional-text">{licitacion.Ubicacion}</td>
                        <td className="px-4 py-4 text-sm">
                          <a
                            href={licitacion.Enlace}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-institutional-blue hover:text-institutional-blue-dark font-medium transition-colors duration-150"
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
              <div className="md:hidden divide-y divide-institutional-border">
                {resultados.map((licitacion, index) => (
                  <div key={licitacion.id} className="p-4 hover:bg-institutional-light/30">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-semibold text-institutional-text">#{index + 1}</span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-institutional-light text-institutional-blue">
                        {licitacion.Tipo}
                      </span>
                    </div>
                    <h3 className="font-semibold text-institutional-text mb-2">{licitacion.Convocatoria}</h3>
                    <p className="text-sm text-institutional-text mb-3">{truncateText(licitacion.Descripcion, 120)}</p>
                    <div className="space-y-1 text-sm text-institutional-text mb-3">
                      <p>
                        <span className="font-medium">Fecha Límite:</span> {licitacion["Fecha Limite"]}
                      </p>
                      <p>
                        <span className="font-medium">Modalidad:</span> {licitacion.Modalidad}
                      </p>
                      <p>
                        <span className="font-medium">Ubicación:</span> {licitacion.Ubicacion}
                      </p>
                    </div>
                    <a
                      href={licitacion.Enlace}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-institutional-blue hover:text-institutional-blue-dark font-medium transition-colors duration-150"
                    >
                      Ver página
                      <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {!isLoading && hasSearched && resultados.length === 0 && (
          <Card className="shadow-lg border-institutional-border">
            <CardContent className="p-12 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-institutional-text mb-2">No se encontraron licitaciones</h3>
              <p className="text-institutional-text">
                No se encontraron licitaciones con esos filtros. Intenta con otras palabras clave.
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
