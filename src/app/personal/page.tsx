"use client"
import { useApiPersonal } from "@/hooks/use-api-personal"

export default function PersonalPage() {
  const { personal, loading, error } = useApiPersonal()

  if (loading) return <p>Cargando...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <div>
      <h1>Lista de Personal</h1>
      <ul>
        {personal.map(p => (
          <li key={p.id}>
            {p.codigo} - {p.nombres} {p.apellidos} - {p.dni}
          </li>
        ))}
      </ul>
    </div>
  )
}
