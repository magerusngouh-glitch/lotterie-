# API Backend - Programme DAVRANE (v0)

Base URL: `/api`

## Auth

- `POST /auth/otp`
  - Démarre la procédure OTP par téléphone.
  - Payload:
    ```json
    { "phone": "+221700000000" }
    ```
- `POST /auth/verify`
  - Vérifie l'OTP et retourne un token JWT.
  - Payload:
    ```json
    { "phone": "+221700000000", "otp": "1234" }
    ```

## Profil

- `GET /profile`
- `PUT /profile`

## Wallet

- `GET /wallet`
- `POST /wallet/topup`
  - Payload:
    ```json
    { "amount": 1000 }
    ```
- `POST /wallet/debit`
  - Payload:
    ```json
    { "amount": 500 }
    ```

## Loterie

- `GET /lottery/next`
- `POST /lottery/participate`
  - Payload:
    ```json
    { "country": "Allemagne", "option": "single" }
    ```

## Contenu éducatif

- `GET /content/countries`
- `GET /content/featured`

## Partenaires

- `GET /partners`

## Notifications

- `GET /notifications`
