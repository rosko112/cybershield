# KLM-01 – Filtriranje storitev

**Avtor:** Aljaž Rošer (@rosko112)  
**Scenarij:** [TS-01](../testni-scenariji/scenarij-1-filtriranje.md)

Čas v sekundah: K = 0,28; P = 1,10; B = 0,10 (klik = 2B); H = 0,40; M = 1,35. R je odziv sistema. Začetno nalaganje strani ni vključeno, saj je stran že naložena.

| Korak | Operatorji | Čas (s) |
|---|---|---:|
| 1. Izbira filtra Za posameznike | M + P + 2B + R1 | 2,668 |
| 2. Preverjanje treh storitev | M | 1,35 |
| 3. Izbira filtra Vse | M + P + 2B + R2 | 2,684 |
| 4. Preverjanje petih storitev | M | 1,35 |
| **Skupaj** | **4M + 2P + 4B + R1 + R2** | **8,052** |

**Skupni predvideni čas:** 8,052 s (vključno z izmerjenim odzivom sistema).

**Meritev R:** R1 = 0,018 s, R2 = 0,034 s. Izmerjeno na objavljeni strani v brskalniku. Uporabili smo mediano petih ponovitev, od programskega klika do dveh ciklov izrisa.

## Komentar
Največ časa vzameta izbira filtrov in premika miške. Nad filtre bi lahko dodali števec prikazanih storitev, da uporabnik hitreje preveri, koliko zadetkov je na voljo.
