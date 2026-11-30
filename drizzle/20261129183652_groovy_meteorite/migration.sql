CREATE TABLE `debts` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`nama_peminjam` text NOT NULL,
	`utang_pokok` real NOT NULL,
	`bunga_persen` real NOT NULL,
	`nominal_bunga` real NOT NULL,
	`total_bayar` real NOT NULL
);
