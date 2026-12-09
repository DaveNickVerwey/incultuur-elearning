import { fakeUser, isLoggedOut } from './state.js'
export const useAuthState = () => [isLoggedOut() ? null : fakeUser, false, undefined]
