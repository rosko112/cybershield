# TS-01 – Filtriranje storitev

**Avtor:** Aljaž Rošer (@rosko112)  
**ID testa:** TS-01

## Namen
Preveriti, ali filter za posameznike pravilno skrije neustrezne storitve in ali se ob ponovni izbiri vseh storitev seznam obnovi.

## Predpogoji
- Spletna stran CyberShield je odprta v namiznem brskalniku. Odpri `storitve.html` ali [objavljeno stran storitev](https://rosko112.github.io/cybershield/storitve.html).
- Stran je naložena do konca, povečava je 100 %, filter »Vse« je izbran.
- Na voljo je miška; uporabnik ima roko na miški.

## Koraki
1. Klikni filter »Za posameznike« nad seznamom storitev.
2. Preveri, da so prikazane samo tri storitve: »Zascita racunalnikov in omrezij«, »Svetovanje« in »Zascita osebnih in poslovnih podatkov«.
3. Klikni filter »Vse«.
4. Preveri, da je ponovno prikazanih vseh pet storitev, tudi »Varnostno testiranje« in »Izobrazevanje zaposlenih«.

## Pričakovani rezultat
Filter spremeni samo seznam storitev, brez ponovnega nalaganja strani. Po izbiri »Vse« se vrne vseh pet kartic storitev. Dodatna kontaktna kartica lahko ostane prikazana pri obeh filtrih.
