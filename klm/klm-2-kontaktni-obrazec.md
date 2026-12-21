# KLM-02 – Pošiljanje splošnega sporočila prek kontaktnega obrazca

**Avtor:** Kristjan Bratkovič (@Kr1stan56)  
**Scenarij:** [TS-02](../testni-scenariji/scenarij-2-kontaktni-obrazec.md)

Čas v sekundah: K = 0,28; P = 1,10; B = 0,10 (klik = 2B); H = 0,40; M = 1,35. R je odziv sistema.

| Korak | Opis | Operatorji | Čas (s) |
|---|---|---|---:|
| 1 | Klik na zavihek »Splošno sporočilo« | M + P + 2B | 2,65 |
| 2 | Preverjanje prikazanega obrazca | M | 1,35 |
| 3 | Klik v polje »Ime in priimek« in vpis »Janez Novak« | M + P + 2B + H + 11K | 5,98 |
| 4 | Klik v polje »E-pošta« in vpis »janez.novak@test.si« | M + P + 2B + H + 22K | 9,06 |
| 5 | Klik v polje »Sporočilo« in vpis besedila (63 znakov) | M + P + 2B + H + 63K | 20,49 |
| 6 | Klik na potrditveno polje | M + P + 2B | 2,65 |
| 7 | Klik na gumb »Pošlji« | M + P + 2B + R | 2,67 |
| **Skupaj** | | **7M + 5P + 10B + 3H + 96K + R** | **44,85** |

**Skupni predvideni čas:** 44,85 s (vključno z izmerjenim odzivom sistema).

**Meritev R:** R = 0,02 s. Izmerjeno na objavljeni strani v brskalniku Chrome z odzivno skripto [`meri-odziv.js`](meri-odziv.js). Mediana petih ponovitev, od klika gumba »Pošlji« do prikaza pojavnega okna.

## Komentar
Največ časa vzame tipkanje — vpis besedila v polje »Sporočilo« predstavlja skoraj polovico celotnega časa (20,49 s od 44,85 s). Predlog izboljšave: dodati predpripravljene predloge sporočil (npr. »Želim več informacij o storitvah«), ki bi uporabniku prihranile ročno tipkanje in zmanjšale število pritiskov tipk.
