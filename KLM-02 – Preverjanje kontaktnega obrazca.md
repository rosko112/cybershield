# KLM-02 – Preverjanje kontaktnega obrazca

**Avtor:** Tim Rednjak
**ID testa:** TS-02

## Tabela KLM ocene

| Korak | Operatorji | Čas |
|---|---|---:|
| Iskanje razdelka Kontakt | M | 1,35 s |
| Pomik do kontaktnega obrazca | P | 1,10 s |
| Klik v polje za ime | P + B | 1,30 s |
| Vnos imena (16 znakov) | 16 K | 4,48 s |
| Klik v polje za e-pošto | P + B | 1,30 s |
| Vnos e-pošte (16 znakov) | 16 K | 4,48 s |
| Klik v polje za sporočilo | P + B | 1,30 s |
| Vnos sporočila (64 znakov) | 64 K | 17,92 s |
| Preverjanje vnesenih podatkov | M | 1,35 s |
| Klik na gumb za pošiljanje | P + B | 1,30 s |
| Odziv sistema | R | 1,00 s |

## Skupni predvideni čas

**35,88 sekunde**

## Komentar

Največ časa vzame vnos sporočila, saj vsebuje največ znakov in zato zahteva največ pritiskov tipk (K). Za izboljšavo bi lahko obrazec omogočal samodejno izpolnjevanje podatkov, na primer imena in e-poštnega naslova, kar bi skrajšalo čas izpolnjevanja.

## Uporabljeni operatorji KLM

| Operator | Pomen | Čas |
|---|---|---:|
| K | Pritisk tipke | 0,28 s |
| P | Premik miške na cilj | 1,1 s |
| B | Klik miške | 0,2 s |
| M | Miselna priprava | 1,35 s |
| R | Odziv sistema | 1,00 s (predpostavljena vrednost) |