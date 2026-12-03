---
id: e-mail-terrain-conflit
scope: domain
paths: ['src/utils/api.ts', 'src/pages/RentalDetail.tsx']
tags: [location, clients, forestar-248]
last_reviewed: 2026-12-03
review_after_days: 90
confidence: draft
---

# E-mail saisi sur le terrain déjà pris par une autre fiche (FORESTAR-248)

L'e-mail saisi à la finalisation (`POST /rental-operator/machine-rental/:id/send-terms-email`) est
aussi écrit sur la fiche client de la location. S'il appartient à une autre fiche, le serveur
répond `409 { code: 'client_conflict', field: 'email', message }` et n'envoie rien : le message est
déjà rédigé (« Cet e-mail est déjà utilisé par une autre fiche client. ») et ne contient **aucune**
coordonnée de l'autre client (RGPD, écrans de terrain).

- `apiRequest` (`src/utils/api.ts`) lève un `HttpError` de `@forestar-be/core` (statut et corps
  conservés) ; `handleSendEmail` (`RentalDetail.tsx`) lit le code par `decodeClientProblem` et
  affiche `message` dans le toast, sinon le message générique d'échec d'envoi.
- Le contrat déjà signé n'est pas régénéré : seul le destinataire change.
