# Naujametinis protų mūšis

Projektas skirtas 4 žaidėjams. Visi mato tą patį klausimą, o atsakyti gali tik tuo metu aktyvus žaidėjas. Rezultatai ir klausimo būsena sinchronizuojami per Supabase Realtime.

## 1. Sukurkite Supabase duomenų bazę
1. Atidarykite https://supabase.com/ ir susikurkite nemokamą paskyrą.
2. Sukurkite naują projektą (Project).
3. Kairėje pasirinkite **SQL Editor** → **New query**.
4. Atidarykite šiame aplanke esantį `supabase.sql`, nukopijuokite visą turinį į SQL Editor ir spauskite **Run**.
5. Supabase projekto **Project Settings → API** puslapyje nukopijuokite **Project URL** ir **anon / publishable key**. Tai viešas kliento raktas, skirtas naudoti naršyklėje; niekada nenaudokite `service_role` rakto.

## 2. Įkelkite projektą į Replit
1. Replit pasirinkite **Create Repl** / **Import code** (pavadinimai gali skirtis).
2. Įkelkite šio ZIP failo turinį arba importuokite iš ZIP.
3. Atidarykite **Secrets** (spynelės ikoną) ir sukurkite du kintamuosius:
   - `VITE_SUPABASE_URL` = jūsų Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = jūsų Supabase anon / publishable key
4. Paleiskite projektą. Jei Replit automatiškai nepaleidžia, Shell lange vykdykite `npm install`, tada `npm run dev`.

## 3. Paskelbkite svetainę
Replit paspauskite **Deploy** / **Publish** ir paskelbkite kaip viešą svetainę. Atidarykite paskelbtą HTTPS adresą.

## 4. Išbandykite
1. Pirmame telefone atidarykite svetainę ir sukurkite žaidimo kambarį.
2. Kiti telefonai nuskenuoja ekrane rodomą QR kodą arba atidaro nukopijuotą nuorodą.
3. Kiekvienas įrašo savo vardą ir prisijungia. Kai prisijungę bent du žaidėjai, galima pradėti.
4. Klausimai ir rezultatai sinchronizuojami visiems.

## Svarbu
- Ši versija yra prototipas: kambario prieigos politika leidžia viešai skaityti ir atnaujinti žaidimo kambarius. Nenaudokite jos jautriems duomenims.
- Vienu metu tame pačiame kambaryje žaiskite tik su žmonėmis, kuriems pasidalijote nuoroda.
- Kambario kodas nėra slaptažodis. Nenaudokite lengvai atspėjamų asmens duomenų.
- Klausimų rinkinį galima keisti `src/main.jsx` faile.
