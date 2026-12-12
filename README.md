# OnlineExam

Frontend for an exam platform. A user signs up, signs in, picks a subject (diploma) from the dashboard, takes its exam, and manages their account settings.

## Live demo

https://online-exam-indol.vercel.app

## What is in it

- Auth screens: login, register, reset password, and a multi step auth flow
- Dashboard that loads the available subjects and shows them as cards
- Exam page per subject, with its own exam and question services
- Account area with a nested layout: account settings and change password
- Route guards: one for the auth pages, one for the signed in area
- HTTP interceptors for auth headers, the loading indicator and error handling
- English and Arabic translations, with the chosen language kept in local storage

## Stack

- Angular 19 with server side rendering
- Angular Material and PrimeNG
- ngx-translate for the English and Arabic copy
- Flowbite, Font Awesome, ngx-toastr, ngx-spinner
- Custom form components: input, validation message, password toggle, submit button, auth card
- Shared validators and a typed API adapter layer

## Run locally

```bash
npm install
npm start
```

Then open `http://localhost:4200`.

The API base URL is in `src/app/shared/environment/environment.ts`.

## Build

```bash
npm run build
```
