import { SignInForm, useMedplumProfile, Document } from '@medplum/react'

function App() {
  const profile = useMedplumProfile()

  if (!profile) {
    return (
      <Document>
        <SignInForm onSuccess={() => undefined}>
          <h2>Sign in to the portal</h2>
        </SignInForm>
      </Document>
    )
  }

  return (
    <Document>
      <h2>Signed in</h2>
      <pre>{JSON.stringify(profile, null, 2)}</pre>
    </Document>
  )
}

export default App
