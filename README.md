# OF1 Firmador Web

Frontend independiente para la experiencia de Firmador. Consume el API central
y se construye con `VITE_APP_TARGET=firmador`.

```powershell
npm ci
npm run build
docker compose --env-file .env.example config --quiet
```
