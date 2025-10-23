import { auth, app } from './firebaseconfig.js'
import { GoogleAuthProvider, signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/10.3.0/firebase-auth.js";
// NUEVO: Importa las funciones de Firestore que necesitamos
import { 
    getFirestore, collection, addDoc, Timestamp,
    query, where, getCountFromServer
} from "https://www.gstatic.com/firebasejs/10.3.0/firebase-firestore.js";

// NUEVO: Inicializa Firestore y la referencia a tu colección de usuarios autorizados
const db = getFirestore(app);
const colRef = collection(db, "usuarios"); // Asegúrate que esta colección exista en tu Firestore

const googleButton = document.querySelector('#googleLogin')

googleButton.addEventListener('click', async () => {
    try {
        $('#alert').hide();
        const credentials = await signInWithPopup(auth, new GoogleAuthProvider());
        const userEmail = credentials.user.email; // Forma correcta de obtener el email

        if (userEmail) {
            // Reincorporamos la verificación de permisos
            const q1 = query(colRef, where("email", "==", userEmail));
            const snapshot = await getCountFromServer(q1);
            const tienePermiso = snapshot.data().count >= 1;

            // NUEVO: Guardamos el registro del intento de login
            await addDoc(collection(db, "visitas"), {
                correo: userEmail,
                fecha: Timestamp.fromDate(new Date()),
                acceso_permitido: tienePermiso // Guardamos si tuvo permiso o no
            });

            if (tienePermiso) {
                // Si tiene permiso, lo mandamos al home
                location.href = "home.html";
            } else {
                // Si no tiene permiso, cerramos sesión y mostramos alerta
                signOut(auth);
                $('#alert').show();
            }
        }
    } catch (e) {
        console.log("Error durante el inicio de sesión:", e);
    }
});