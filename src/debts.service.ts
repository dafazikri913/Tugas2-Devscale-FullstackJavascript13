import {
  createDebt,
  deleteDebtById,
  findAllDebts,
  findDebtById,
  updateDebtById,
} from "./debts.repository";
import type { InterestCalculation, UpdateDebtInput } from "./debts.types";

function jsonResponse(data: unknown, status = 200) {
  return Response.json(data, { status });
}

function errorResponse(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

function isValidId(id: number): boolean {
  return Number.isInteger(id) && id > 0;
}


export function hitungBungaHutang(utangPokok: number): InterestCalculation {
  const bungaPersen = 2;
  const nominalBunga = utangPokok * (bungaPersen / 100);
  const totalBayar = utangPokok + nominalBunga;

  return {
    bungaPersen,
    nominalBunga,
    totalBayar,
  };
}

export async function listDebts() {
  const allDebts = await findAllDebts();
  return jsonResponse({
    message: "Berhasil mengambil data hutang",
    data: allDebts,
  });
}

export async function insertDebt(req: Request) {
  let body: { namaPeminjam?: unknown; utangPokok?: unknown };
  try {
    body = (await req.json()) as { namaPeminjam?: unknown; utangPokok?: unknown };
  } catch {
    return errorResponse("Body request harus berupa JSON yang valid.", 400);
  }

  if (
    typeof body.namaPeminjam !== "string" ||
    body.namaPeminjam.trim() === "" ||
    typeof body.utangPokok !== "number" ||
    !Number.isFinite(body.utangPokok) ||
    body.utangPokok <= 0
  ) {
    return errorResponse(
      "Input tidak valid. Wajib isi 'namaPeminjam' (string) dan 'utangPokok' (angka > 0).",
      400
    );
  }

  const hasilHitung = hitungBungaHutang(body.utangPokok);

  const insertedDebt = await createDebt({
    namaPeminjam: body.namaPeminjam.trim(),
    utangPokok: body.utangPokok,
    bungaPersen: hasilHitung.bungaPersen,
    nominalBunga: hasilHitung.nominalBunga,
    totalBayar: hasilHitung.totalBayar,
  });

  return jsonResponse(
    {
      message: "Data hutang berhasil dihitung & disimpan!",
      data: insertedDebt,
    },
    201
  );
}

export async function getDebt(debtId: number) {
  if (!isValidId(debtId)) {
    return errorResponse("Params is not a valid number", 400);
  }

  const debt = await findDebtById(debtId);
  if (!debt) {
    return errorResponse("Data hutang tidak ditemukan.", 404);
  }

  return jsonResponse({
    message: "Berhasil mengambil detail hutang",
    data: debt,
  });
}

export async function changeDebt(debtId: number, body: UpdateDebtInput) {
  if (!isValidId(debtId)) {
    return errorResponse("Params is not a valid number", 400);
  }

  const hasNama = body.namaPeminjam !== undefined;
  const hasUtang = body.utangPokok !== undefined;
  if (!hasNama && !hasUtang) {
    return errorResponse("Isi minimal salah satu field: 'namaPeminjam' atau 'utangPokok'.", 400);
  }

  if (hasNama && (typeof body.namaPeminjam !== "string" || body.namaPeminjam.trim() === "")) {
    return errorResponse("Field 'namaPeminjam' harus berupa string yang tidak kosong.", 400);
  }

  if (
    hasUtang &&
    (typeof body.utangPokok !== "number" || !Number.isFinite(body.utangPokok) || body.utangPokok <= 0)
  ) {
    return errorResponse("Field 'utangPokok' harus berupa angka > 0.", 400);
  }

  const existing = await findDebtById(debtId);
  if (!existing) {
    return errorResponse("Data hutang tidak ditemukan.", 404);
  }

  const nextNama = hasNama ? body.namaPeminjam!.trim() : existing.namaPeminjam;
  const nextUtang = hasUtang ? body.utangPokok! : existing.utangPokok;
  const hasilHitung = hitungBungaHutang(nextUtang);

  const updatedDebt = await updateDebtById(debtId, {
    namaPeminjam: nextNama,
    utangPokok: nextUtang,
    bungaPersen: hasilHitung.bungaPersen,
    nominalBunga: hasilHitung.nominalBunga,
    totalBayar: hasilHitung.totalBayar,
  });

  return jsonResponse({
    message: "Data hutang berhasil diperbarui!",
    data: updatedDebt,
  });
}

export async function removeDebt(debtId: number) {
  if (!isValidId(debtId)) {
    return errorResponse("Params is not a valid number", 400);
  }

  const deletedDebt = await deleteDebtById(debtId);
  if (!deletedDebt) {
    return errorResponse("Data hutang tidak ditemukan.", 404);
  }

  return new Response(null, { status: 204 });
}
