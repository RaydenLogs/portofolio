// Link dianggap valid jika terisi dan bukan "#" (placeholder)
export const hasLink = (href) => typeof href === "string" && href.trim() !== "" && href.trim() !== "#";
