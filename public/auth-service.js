// auth-service.js - Servicio de Autenticación Profesional
import { 
    getAuth, 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { app } from './firebase-config.js';

const auth = getAuth(app);

class AuthService {
    constructor() {
        this.currentUser = null;
        this.authListeners = [];
    }

    // Registrar nuevo usuario
    async register(email, password, displayName) {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            
            // Actualizar perfil con nombre
            await updateProfile(userCredential.user, {
                displayName: displayName
            });

            return {
                success: true,
                user: userCredential.user
            };
        } catch (error) {
            return {
                success: false,
                error: this.getErrorMessage(error.code)
            };
        }
    }

    // Iniciar sesión
    async login(email, password) {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            return {
                success: true,
                user: userCredential.user
            };
        } catch (error) {
            return {
                success: false,
                error: this.getErrorMessage(error.code)
            };
        }
    }

    // Cerrar sesión
    async logout() {
        try {
            await signOut(auth);
            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: this.getErrorMessage(error.code)
            };
        }
    }

    // Recuperar contraseña
    async resetPassword(email) {
        try {
            await sendPasswordResetEmail(auth, email);
            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: this.getErrorMessage(error.code)
            };
        }
    }

    // Verificar estado de autenticación
    checkAuthState(callback) {
        return onAuthStateChanged(auth, (user) => {
            this.currentUser = user;
            callback(user);
            this.notifyListeners(user);
        });
    }

    // Obtener usuario actual
    getCurrentUser() {
        return this.currentUser;
    }

    // Verificar si está autenticado
    isAuthenticated() {
        return this.currentUser !== null;
    }

    // Manejo de errores
    getErrorMessage(errorCode) {
        const messages = {
            'auth/email-already-in-use': 'El correo ya está registrado',
            'auth/invalid-email': 'Correo electrónico inválido',
            'auth/operation-not-allowed': 'Operación no permitida',
            'auth/weak-password': 'La contraseña es demasiado débil',
            'auth/user-disabled': 'Esta cuenta ha sido deshabilitada',
            'auth/user-not-found': 'Usuario no encontrado',
            'auth/wrong-password': 'Contraseña incorrecta',
            'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde',
            'auth/network-request-failed': 'Error de conexión'
        };
        
        return messages[errorCode] || 'Error desconocido';
    }

    // Sistema de listeners
    addAuthListener(callback) {
        this.authListeners.push(callback);
    }

    notifyListeners(user) {
        this.authListeners.forEach(callback => callback(user));
    }
}

export const authService = new AuthService();