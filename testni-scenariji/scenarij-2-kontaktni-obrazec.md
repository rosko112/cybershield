# TS-02 – Pošiljanje splošnega sporočila prek kontaktnega obrazca

**Avtor:** Kristjan Bratkovič (@Kr1stan56)  
**ID testa:** TS-02

## Namen
Preveriti, ali lahko uporabnik prek zavihka »Splošno sporočilo« na kontaktni strani uspešno izpolni obrazec in pošlje sporočilo ter ali se po oddaji prikaže potrditev in polja izpraznijo.

## Predpogoji
- Spletna stran CyberShield je odprta v namiznem brskalniku. Odpri `kontakt.html` ali [objavljeno kontaktno stran](https://rosko112.github.io/cybershield/kontakt.html).
- Stran je naložena do konca, povečava je 100 %.
- Privzeto je izbran zavihek »Povpraševanje po storitvi«.
- Na voljo je miška in tipkovnica; uporabnik ima roko na miški.

## Koraki
1. Klikni zavihek »Splošno sporočilo« nad obrazcem.
2. Preveri, da se prikaže obrazec s polji: Ime in priimek, E-pošta, Sporočilo in potrditveno polje.
3. Klikni v polje »Ime in priimek« in vpiši `Janez Novak`.
4. Klikni v polje »E-pošta« in vpiši `janez.novak@test.si`.
5. Klikni v polje »Sporočilo« in vpiši `Pozdravljeni, zanima me več informacij o vaših storitvah.`
6. Klikni na potrditveno polje »Strinjam se z obdelavo osebnih podatkov«.
7. Klikni gumb »Pošlji«.

## Pričakovani rezultat
Po kliku na »Pošlji« se prikaže pojavno okno (alert) z besedilom »Sporočilo poslano! Odgovorili vam bomo v najkrajšem možnem času.«. Po potrditvi okna se vsa polja obrazca izpraznijo. Stran se ne naloži znova.
