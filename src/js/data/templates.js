/*
 * Template pesan form kontak.
 * {name} = nama pengirim, {message} = pesan yang diketik.
 * Format dua bahasa: "Indonesia||English". "\n" = baris baru.
 */
export const templates = {
  emailSubject: "Halo dari {name}||Hello from {name}",
  emailBody: "Halo Rayden,\n\n{message}\n\nSalam,\n{name}||Hello Rayden,\n\n{message}\n\nBest regards,\n{name}",
  waText: "Halo Rayden, saya {name}.\n\n{message}||Hello Rayden, I’m {name}.\n\n{message}",
};
