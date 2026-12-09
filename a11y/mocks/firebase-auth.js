import { fakeUser, isLoggedOut } from './state.js'
export const getAuth = () => ({ get currentUser() { return isLoggedOut() ? null : fakeUser } })
export const signInWithEmailAndPassword = async () => ({ user: fakeUser })
export const signOut = async () => {}
export const deleteUser = async () => {}
