// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { 
    getFirestore, 
    collection, 
    doc, 
    setDoc, 
    getDoc, 
    updateDoc, 
    deleteDoc, 
    onSnapshot,
    query,
    orderBy,
    where
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";
import { 
    getAuth, 
    onAuthStateChanged, 
    signInAnonymously,
    signOut,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAz8yLniqNF3SkOVbInRE59WovjsyBKOzo",
  authDomain: "ph-alquileres-gestion.firebaseapp.com",
  projectId: "ph-alquileres-gestion",
  storageBucket: "ph-alquileres-gestion.firebasestorage.app",
  messagingSenderId: "5189681552",
  appId: "1:5189681552:web:764cc61e3830c3a30b3315"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Función para obtener una referencia a la colección de reservas del usuario
function getUserReservasRef(userId) {
    return collection(db, 'users', userId, 'reservas');
}

// Función para obtener referencia a un documento específico de reserva
function getReservaRef(userId, reservaId) {
    return doc(db, 'users', userId, 'reservas', reservaId.toString());
}

// Función para obtener referencia de configuración del usuario
function getUserConfigRef(userId) {
    return doc(db, 'users', userId, 'configuraciones', 'config');
}

// Función para obtener reservas con ordenamiento por fecha
function getReservasQuery(userId, ordenarPor = 'fechaEntrada') {
    const reservasRef = getUserReservasRef(userId);
    return query(reservasRef, orderBy(ordenarPor));
}

// Función para obtener reservas activas
function getReservasActivasQuery(userId) {
    const reservasRef = getUserReservasRef(userId);
    const hoy = new Date().toISOString().split('T')[0];
    return query(reservasRef, where('fechaSalida', '>=', hoy), orderBy('fechaSalida'));
}

export { 
    db, 
    auth, 
    app,
    getUserReservasRef, 
    getReservaRef, 
    getUserConfigRef,
    getReservasQuery,
    getReservasActivasQuery,
    setDoc,
    getDoc,
    updateDoc,
    deleteDoc,
    onSnapshot,
    onAuthStateChanged,
    signInAnonymously,
    signOut,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    sendPasswordResetEmail
};