# OF1 Firmador Web

Frontend independiente para la experiencia de Firmador. Consume el API central
y se construye con `VITE_APP_TARGET=firmador`.

```powershell
npm ci
npm run build
docker compose --env-file .env.example config --quiet
```

## APK Android de prueba

El APK se genera en el host Windows, fuera del contenedor web. Se necesitan
Node/npm, JDK 17 y Android SDK con la plataforma 35. `android/local.properties`
debe apuntar al SDK instalado en esa computadora.

```powershell
Copy-Item .env.android.example .env.android
# Editar .env.android: usar la URL HTTPS real del API accesible desde el telefono.
npm ci
npm run android:sync
cd android
.\gradlew.bat assembleDebug
```

Resultado: `android/app/build/outputs/apk/debug/app-debug.apk`. El modo
`android` de Vite lee `.env.android`; `VITE_APP_TARGET=firmador` mantiene las
rutas del producto. `localhost` dentro del APK se refiere al telefono, por lo
que la URL local del Compose solo sirve para la UI web en esta computadora.
Para distribuir un APK de produccion hay que configurar la firma de release
con un keystore privado y generar el artefacto firmado.
