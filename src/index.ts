import {
  changeDebt,
  getDebt,
  insertDebt,
  listDebts,
  removeDebt,
} from "./debts.service";
import type { UpdateDebtInput } from "./debts.types";

Bun.serve({
  port: 8000,
  routes: {
    "/debts": {
      GET: () => listDebts(),
      POST: (req) => insertDebt(req),
    },
    "/debts/:id": {
      GET: async (req) => {
        const debtId = req.params.id;
        return getDebt(Number(debtId));
      },
      PATCH: async (req) => {
        const debtId = req.params.id;
        const body = (await req.json()) as UpdateDebtInput;
        return changeDebt(Number(debtId), body);
      },
      DELETE: (req) => {
        const debtId = req.params.id;
        return removeDebt(Number(debtId));
      },
    },
  },
});

console.log("Server API Bunga Hutang aktif di http://localhost:8000");
