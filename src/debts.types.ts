export interface DebtPayload {
  namaPeminjam: string;
  utangPokok: number;
  bungaPersen: number;
  nominalBunga: number;
  totalBayar: number;
}

export interface CreateDebtInput {
  namaPeminjam: string;
  utangPokok: number;
}

export interface UpdateDebtInput {
  namaPeminjam?: string;
  utangPokok?: number;
}

export interface InterestCalculation {
  bungaPersen: number;
  nominalBunga: number;
  totalBayar: number;
}
