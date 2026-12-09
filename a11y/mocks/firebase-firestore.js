import { fakeProfiel } from './state.js'
export const getFirestore = () => ({})
export const doc = (_db, col, id) => ({ col, id })
export const getDoc = async () => ({ exists: () => true, data: () => fakeProfiel, id: 'a11y-test' })
export const setDoc = async () => {}
export const deleteDoc = async () => {}
