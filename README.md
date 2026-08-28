# Docsi-
Application mobile qui a pour but de gérer les documents de l'utilisateur , faire des rappels lorsque la date d'expiration approche , et bien plus ! 


## Conventions pour nommer les branches : 
feat/* : pour les features
docs : pour tout travail concernant la documentatino (ex : README.md)
chores/* : tout autres taches qui n'appartient pas aux categories precedentes

## Stack

- **App mobile** : React Native + Expo (TypeScript)
- **LLM** : Gemini (`gemini-3.6-flash`) via `@google/genai`

## Lancer le projet

1. `npm install` 
2. `npm start` puis scanner le QR code avec l'app Expo Go, ou `npm run android` / `npm run ios` / `npm run web`

Note de sécurité : la clé API est actuellement embarquée côté client (`EXPO_PUBLIC_*`), ce qui convient pour le prototypage MVP. Avant un lancement public, il faudra passer par un backend qui fait l'appel à l'API pour ne pas exposer la clé dans l'app.
