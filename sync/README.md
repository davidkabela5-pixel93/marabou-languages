# Synchronisation — V0.9.1b
Infrastructure isolée du professeur IA. Aucun transfert de progression ni accès depuis la PWA à ce stade. Le jeton administrateur sert uniquement au diagnostic, ne jamais l'insérer dans le frontend.

Depuis PowerShell, dans le dépôt à jour :
```powershell
cd sync
npx wrangler d1 create marabou-languages-sync
```
Copier le database_id retourné dans wrangler.toml local (remplacer REPLACE_WITH_D1_DATABASE_ID). Ne pas réutiliser le jeton IA.
```powershell
npx wrangler d1 migrations apply marabou-languages-sync --remote
$syncToken = node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
$syncToken | npx wrangler secret put SYNC_ADMIN_TOKEN
npx wrangler deploy
```
Utiliser l'URL réellement retournée par Wrangler :
```powershell
Invoke-RestMethod -Uri "https://<worker-url>/v1/health" -Headers @{Authorization="Bearer $syncToken"}
```
Attendu : status ok, schema 1, api v1, progressionEnabled false. Conserver le jeton dans un gestionnaire de mots de passe, puis Remove-Variable syncToken. Ne pas partager le jeton. L'identifiant D1 n'est pas un secret mais la configuration locale doit être conservée pour les prochains déploiements.

Tests : node --test sync/worker.test.mjs depuis la racine (Node 22 récent ou supérieur). Le test SQLite ne remplace pas un test D1 distant. Les tables de progression et les routes de lecture/écriture seront introduites après définition de l'authentification et des règles de fusion.
