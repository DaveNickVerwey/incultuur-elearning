// Testbuild voor toegankelijkheidsmetingen: Firebase is vervangen door een nep-gebruiker,
// zodat ook de pagina's achter de login getest kunnen worden. Niet voor productie.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const mock = (f) => fileURLToPath(new URL(`./a11y/mocks/${f}`, import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^firebase\/app$/, replacement: mock('firebase-app.js') },
      { find: /^firebase\/auth$/, replacement: mock('firebase-auth.js') },
      { find: /^firebase\/firestore$/, replacement: mock('firebase-firestore.js') },
      { find: /^react-firebase-hooks\/auth$/, replacement: mock('react-firebase-hooks-auth.js') },
    ],
  },
  build: { outDir: 'dist-a11y' },
})
