# IPR-XR: Лабораторія контрольованого сидячого досягання (`v0.2.0-web`)

Чиста браузерна **Web / WebXR** реалізація без Godot (`HTML5 + Vanilla CSS + Vanilla JS + 3D Canvas + WebXR Device API`).

**Автор, розробник та володілець 100% виключних прав:** **Максим Сопілка** (`Maksym Sopilka, MD, Psychiatrist`), лікар-психіатр (див. [`LICENSE.txt`](LICENSE.txt)).

## Швидкий запуск
1. **Локально без сервера:** відкрийте `IPR_XR_Seated_Reach_Lab_Web_v0.2.0.html` подвійним кліком у Chrome, Edge, Firefox чи Safari.
2. **На локальному сервері або GitHub Pages:**
   ```bash
   python3 -m http.server 8080
   ```
   та відкрийте `http://localhost:8080/index.html`.
3. **У Meta Quest 3 (WebXR):** відкрийте сторінку через штатний **Meta Quest Browser** і натисніть кнопку `Запустити WebXR (Meta Quest 3)`.

## Архітектура модулів
- `core.js` — чисте детерміноване ядро (чистий JS `SHA-256`, генератор `.zip`, `Zero-PII` фільтр, захист CSV від ін’єкції формул, `Ceteris Paribus` генератор цілей і `geometry_hash`, `SafetyStateMachine` із паузою `> 500 мс` та забороною автопідвищення складності, обчислення кінематики з правилом розриву `100 мс`, 11+1 експорт `Schema v0.2.0`).
- `renderer3d.js` — інтерактивна 3D-студія на `<canvas>` (`3/4 Студія`, `Очі VR (POV)`, `Зверху`, кільця `30/50/70 см`, сидячий origin `[0, 0.93, 0]`, золоті цілі та смарагдове кільце наближення `ProgressRing` в Умові B, PNG-скриншоти) + хук WebXR (`navigator.xr`).
- `app.js`, `styles.css`, `index.html` — двомовний інтерфейс клініциста (`UA / EN`), 4 вкладки, живі векторні SVG-графіки `Within-Person A/B` та `EMA`, локальне збереження у `localStorage`.
- `tests/core.test.js` — автотести чистого ядра через `node --test`.
