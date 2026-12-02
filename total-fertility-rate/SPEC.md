GOAL:    Viewer follows Budi's dramatic confrontation over Total Fertility Rate (TFR = 2.1), discovers why 2 children per couple still shrinks population, sees Indonesia's drop from 5.61 (1971) to ~2.13 and provincial gap (Papua Pegunungan 2.78 vs DKI Jakarta 1.75), and remembers Pitu Labs' "Berhenti Kira-kira, Mulai dari Data".
OUTPUT:  HyperFrames, 1080 x 1920 (9:16 vertical Shorts/Reels), 30 fps
TIME:    56.5 seconds x 30 fps = 1695 frames (Google TTS Indonesian VO 55.04 s at 0.25 s + CC0 BGM + rotated local SFX)
LOOK:    ground #FAFAF8 (Putih Gading) with 48 px editorial coordinate grid rgba(6,52,89,0.045);
         primary ink #063459 (Pitu Navy), muted body ink #4B5A68 (Abu Teks);
         brand highlight #FD9E07 (Pitu Amber) & #FFF4E0 (Amber Soft) — ONLY for fills, badges, flags, nodes, and dark-ink buttons (NEVER amber text on white);
         critical accent #C92A15 (Merah Bata — threshold 2.1, shrinking arrow, crossed-out 20th figure, DKI Jakarta <2.1);
         growth/child ink #1D4ED8 (Cobalt) & #DBEAFE (soft fill);
         display font Poppins 800/900 at 52–132 px (-0.02em tracking, tabular-nums);
         body/quote font Poppins 600 & Playfair Display 700 italic at 30–38 px (strictly >= 30 px everywhere);
         medium: B1/B2 Editorial Hand-Drawn 2D stickman (4.3-head proportions, 2-segment elbows, oval hands/feet, 12 fps deterministic ink line boil), flat marker props, zero 3D/gradients/glow.
SAFE:    9:16 platform safe zone: y 288..1248 px, x 120..888 px (y < 840) narrowing to x 120..780 px (y >= 840); all elements centered on x=540 px inside a full-height room stage (warm `#FFF4E0` wall light shafts, `y=68` ceiling trim, easel legs/monuments & `2.3x` characters grounded on `y=1580` horizon, `#E2E9F2` perspective tiled floor down to `1920 px`) + persistent top-left `@pitulabs` watermark pill.
OBJECTS: 1) KAR1 Budi — articulated 2D stickman with round editorial glasses & amber clipboard/flag;
         2) KAR2 Tetangga Skeptis — hair tuft, blue tie, laughing/shocked/amazed reactions;
         3) Neraca 2,1, 10-Family Tally (20 -> 19 -> +0,1 = 21), Indonesia Vertical Spline (0.0–6.0), 3-Tier Demographic Stack, Pitu Labs Logo End Card.
MOTION:  enter: power4.out / blur-in (0.2–0.38 s); pop stamps: back.out(1.45); smooth spline/morph eases aligned frame-accurately to vo-google.wav pauses; exit: power3.in (0.18 s).
SHOTS:   scene01-hook (0.00–5.80s): Tilted 2 vs 2 scale + shrinking red arrow while Budi panics;
         scene02-aturan (5.80–11.80s): Clipboard flips -> 1 mother -> "2,1" amber/red rule stamps on vocal cue;
         scene03-ejekan (11.80–16.75s): Tetangga bursts in laughing, taps 1+1=2 calculator & mocks 0,1 baby doodle;
         scene04-tantangan (16.75–22.60s): Budi summons 10 parent pairs vs 20 blue children lining up in neat 2-by-2 pairs;
         scene05-hilang (22.60–28.55s): Tetangga cheers -> 20th figure flashes red, crossed out, floats away ("19 tersisa");
         scene06-reveal (28.55–33.55s): 19 vs 20 deficit -> Budi patches "+0,1" Amber figure -> 21 (= 2,1); Tetangga stunned;
         scene07-1971 (33.55–38.75s): Match vertical axis 0..6 -> Budi plants "5,61" flag atop 1971 SP1971 peak;
         scene08-terjun (38.75–41.95s): Plunge down 2010 (2,41) & LF SP2020 (2,18) -> skids to ~2,13 edge above red 2,1 cliff;
         scene09-provinsi (41.95–46.85s): Papua Pegunungan (2,78) above 2,1 vs DKI Jakarta (1,75) below 2,1 (+ DIY 1,84 & Jatim 1,95);
         scene10-piramida (46.85–50.65s): 3-tier pyramid (Anak/Kerja/Lansia) morphs top-heavy while Budi & Tetangga brace below;
         scene11-endcard (50.65–56.50s): Pitu Labs SVG logo + "Berhenti Kira-kira, Mulai dari Data." + Amber CTA pill "Follow @pitulabs" + BPS/BKKBN source.
BANNED:  dark void, glow/bloom/particles, 3D bevels, gradients, amber text on white, sub-28px text, repeating VO verbatim, stale 3-cards row, uniform fade+slide-up.
SOUND:   vo-google.wav (User Google TTS normalized to -16 LUFS, 55.04 s at 0.25 s), CC0 bgm.wav carved & ducked around VO via carve.mjs, rotated Pixabay SFX (no chimes).
QA:      hyperframes check --json, snapshot --review, phone width sheet, hyperframes audio on final render.
