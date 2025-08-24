"use client"
import { useState, useEffect, useCallback } from "react"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api"

export interface PersonalDTO {
  id: number
  codigo: string
  nombres: string
  apellidos: string
  dni: string
  telefono?: string
  correoPersonal?: string
  direccion?: string
  sexo?: string
}

export function useApiPersonal() {
  const [personal, setPersonal] = useState<PersonalDTO[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchPersonal = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch(`${API_BASE_URL}/personal`)
      if (!res.ok) throw new Error("Error en la API")
      const data = await res.json()
      setPersonal(data)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchPersonal() }, [fetchPersonal])

  return { personal, loading, error, refresh: fetchPersonal }
}
