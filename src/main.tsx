import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from '@/app/router'
import { AuthProvider } from '@/auth/AuthProvider'
import { getDeviceId, registerAppOpen } from '@/db/meta'
import { requestPersistentStorage } from '@/lib/storage'
import './index.css'

// Arranque local: no depende de internet.
void (async () => {
  await getDeviceId()
  await registerAppOpen()
  await requestPersistentStorage()
})()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
