# TS-02 – Preverjanje kontaktnega obrazca

**Avtor:** Tim Rednjak 
**ID testa:** TS-02

## Namen

Preveriti, ali kontaktni obrazec na spletni strani CyberShield pravilno sprejme uporabnikove podatke, preveri obvezna polja in omogoča oddajo sporočila.

## Predpogoji

- Spletna stran CyberShield je odprta v namiznem brskalniku.
- Odprta je podstran s kontaktnim obrazcem: https://rosko112.github.io/cybershield/
- Stran je v celoti naložena.
- Povečava brskalnika je nastavljena na 100 %.
- Uporabnik ima pripravljene testne podatke:
  - Ime: Testni Uporabnik
  - E-pošta: test@example.com
  - Sporočilo: Pozdravljeni, zanima me več informacij o vaših storitvah.

## Koraki

1. Na spletni strani poišči razdelek »Kontakt«.
2. Pomakni se do kontaktnega obrazca.
3. Klikni v polje za vnos imena.
4. Vpiši »Testni Uporabnik«.
5. Klikni v polje za e-poštni naslov.
6. Vpiši »test@example.com«.
7. Klikni v polje za sporočilo.
8. Vpiši »Pozdravljeni, zanima me več informacij o vaših storitvah.«
9. Preveri, ali so vsi vneseni podatki pravilni.
10. Klikni gumb za pošiljanje sporočila.
11. Preveri, ali se prikaže potrditev uspešne oddaje oziroma ustrezno obvestilo obrazca.

## Pričakovani rezultat

Kontaktni obrazec omogoča vnos vseh zahtevanih podatkov. Po kliku na gumb za pošiljanje se podatki preverijo in uporabnik prejme ustrezno povratno informacijo. Če je obrazec pravilno izpolnjen in je pošiljanje podprto, se prikaže potrditev uspešne oddaje sporočila. Stran pri tem ne sme prikazati nepričakovane napake.