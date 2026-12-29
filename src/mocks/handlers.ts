import { http, HttpResponse } from 'msw'

const baseUrl = import.meta.env.VITE_API_BASE_URL

export const handlers = [http.get(`${baseUrl}/health`, () => HttpResponse.json({ status: 'ok' }))]
