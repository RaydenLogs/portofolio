import { initPointer } from "./lib/pointer.js";
import { initLang, onLang } from "./i18n.js";
import { render } from "./ui/render.js";
import { initBanner, playBanner } from "./features/banner.js";
import { initBannerMedia } from "./features/banner-media.js";
import { initAvatar } from "./features/avatar.js";
import { initQuotes } from "./features/quotes.js";
import { initTheme } from "./features/theme.js";
import { initPalette } from "./features/palette.js";
import { initHeader } from "./features/header.js";
import { initContact } from "./features/contact.js";
import { initClock } from "./features/clock.js";
import { initCursor } from "./features/cursor.js";
import { initBackground } from "./features/background.js";
import { initRipple } from "./features/ripple.js";

initPointer();
onLang(render); // Render ulang saat bahasa berganti.
initBanner();
initQuotes();
initLang(); // Memicu render dan terjemahan pertama.
initTheme();
initPalette();
initHeader();
initAvatar();
initBannerMedia();
initContact();
initRipple();
initClock();
initCursor();
initBackground();
playBanner();
