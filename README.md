# Clean My Android Now 🧹✨

Una app móvil nativa para la gestión de almacenamiento, optimización y cuidado del dispositivo. Construida con React Native, Expo, TypeScript y orientada a ser compatible con Android 5.0 (minSdk 21).

## Funciones Principales
- Analizador de almacenamiento real.
- Autenticación con Correo o con Google.
- **Sistema de Trial Anti-Tamper:** Bloqueado por servidor a las 24 horas del primer login (sin trucar la fecha/hora local).
- **Compra Única (Lifetime):** React Native IAP para compras In-App en la Play Store (USD 5). Verificada vía Cloud Functions (Server-to-Server).

## Arquitectura

- No Redux. Se usan React Context API con Hooks personalizados (`AuthProvider`, `TrialProvider`, `BillingProvider`).
- Expo SDK 50/51 estabilizado y compatible para EAS Build.
- Backend en **Firebase**: Authentication, Firestore y Cloud Functions.

---

## 🔥 Requisitos y Setup Backend (Firebase & Google Play)

### 1. Configurar Firebase Console
1. Crea un nuevo proyecto en [Firebase Console](https://console.firebase.google.com/).
2. Activa **Authentication**: Habilita **Email/Password** y **Google**.
3. Activa **Firestore Database**: Despliega las reglas iniciales y fíjate de tenerlas operativas para la colección `users/{uid}`.
```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      // El usuario solo puede leer sus propios datos de trial/premium.
      allow read: if request.auth != null && request.auth.uid == userId;
      // SOLO SERVER PREDOMINA DE ESCRIBIR ACA.
      allow write: if false;
    }
  }
}
```
4. Registra tu aplicación Android con el nombre de paquete: **`com.cleanmyandroidnow.app`**. Obten un `google-services.json` temporal si es requerido y configura tu SDK.
5. Pega los datos de la app de Firebase dentro de `src/services/firebase.ts`.

### 2. Configurar Autenticación con Google
- En Firebase Auth, en el método de Google, añade el SHA-1 de tu app generada (necesitarás el que te provee EAS/Play Console).
- Pega los **Client IDs** en `src/auth/AuthProvider.tsx` (en el hook de `useIdTokenAuthRequest`).

### 3. Deploy Cloud Functions
1. Desde tu terminal y la carpeta `functions`, inicia Firebase:
```bash
npm install -g firebase-tools
firebase login
firebase use tu-id-de-proyecto-firebase
```
2. Instala dependencias para las Cloud Functions y haz el deploy.
```bash
cd functions
npm install
firebase deploy --only functions
```

### 4. Configurar In-App-Purchase (Google Play Console)
1. Tienes que subir una primera versión compilada (`.aab` generado por EAS) en modo Testing Cerrado.
2. Ve a Productos de Compra Integrada -> Crear Producto.
3. El ID del producto (SKU) debe ser exactamente: **`abc_cleaner_lifetime_5usd`**.
4. Precio: USD 5. Tipo de compra: Pago único (Vida útil / Lifetime).
5. Activa el acceso API de la consola desarrollador: Vincula la API a tu Google Cloud Console.
6. Baja un `.json` de tus credenciales de Play Developer API y dale permiso de `Propietario/Editor` en IAM. Modifica la Cloud Function para poder usarla con las credenciales o inyéctalas en el entorno del Cloud Function.

---

## 🚀 Cómo hacer el EAS Build para Android

El proyecto requiere módulos nativos instalados para IAP e identificadores nativos o Firebase/Authentication con flujos nativos OAuth, por eso debe compilarse con EAS.

Paso 1: Configurar EAS en tu terminal (si no lo tienes):
```bash
npx eas-cli login
```

Paso 2: Compilar el `.apk` para desarrollo/probador local
```bash
npx eas build --profile development --platform android
```

Paso 3: Compilar para Play Store (`.aab` de Producción)
```bash
npx eas build --profile production --platform android
```

> **Aclaración**: Si se necesita customizar los archivos directos de Gradle y Android de forma expuesta:
```bash
npx expo prebuild
```
Esto autogenerará las carpetas usando los templates y los Plugins de Configuración guardados en `app.config.js`.
