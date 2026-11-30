import { sqliteTable, integer, text, real } from "drizzle-orm/sqlite-core";

export const debts = sqliteTable("debts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  namaPeminjam: text("nama_peminjam").notNull(),
  utangPokok: real("utang_pokok").notNull(),
  bungaPersen: real("bunga_persen").notNull(),
  nominalBunga: real("nominal_bunga").notNull(),
  totalBayar: real("total_bayar").notNull(),
});
