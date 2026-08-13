import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MedplumClient } from '@medplum/core'
import { MedplumProvider } from '@medplum/react'
import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'
import '@medplum/react/styles.css'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Notifications } from '@mantine/notifications'
import '@mantine/notifications/styles.css'

const medplum = new MedplumClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MantineProvider>
      <Notifications />
      <BrowserRouter>
        <MedplumProvider medplum={medplum}>
          <App />
        </MedplumProvider>
      </BrowserRouter>
    </MantineProvider>
  </StrictMode>,
)