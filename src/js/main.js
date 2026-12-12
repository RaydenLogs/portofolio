import { initPointer } from "./lib/pointer.js";
import { initLang, onLang } from "./i18n.js";
import { render } from "./ui/render.js";
import { initBanner, playBanner } from "./features/banner.js";
import { initQuotes } from "./features/quotes.js";
import { initTheme } from "./features/theme.js";
import { initPalette } from "./features/palette.js";
import { initHeader } from "./features/header.js";
import { initContact } from "./features/contact.js";
import { initClock } from "./features/clock.js";
import { initCursor } from "./features/cursor.js";
import { initBackground } from "./features/background.js";

initPointer();
onLang(render);          // render ulang konten saat bahasa berganti
initBanner();
initQuotes();
initLang();              // memicu render + terjemahan pertama
initTheme();
initPalette();
initHeader();
initContact();
initClock();
initCursor();
initBackground();
playBanner();
