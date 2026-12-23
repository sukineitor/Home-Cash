# Portadas 3D de los juegos

Escenas originales modeladas por código y renderizadas con Blender (Cycles).

1. `pip install bpy pillow` (la versión de Python debe coincidir con la de `bpy`).
2. Copia aquí las fuentes: `fr.ttf` (Fraunces 900) y `em_<código>.ttf` (Noto Emoji 700), ambas con licencia OFL.
3. `mkdir -p out && S=90 python scenes.py rueda dragon` (uno o más nombres de escena).
4. `python export.py` guarda los WebP en `public/game-art/covers`.

`supervivencia.py` genera el escudo del modo Supervivencia (`src/assets/images/survival_emblem.webp`).
