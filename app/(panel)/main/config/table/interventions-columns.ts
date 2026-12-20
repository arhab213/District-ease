"use client";

import {
  createColumnHelper,
} from "@tanstack/react-table";
import { type DataTableFeatures } from "@/lib/core/config/data-table-features";

type Intervention = {
  date: string;
  poste: string;
  type: string;
  technician: string;
  status: "Completed" | "In progress" | "Pending";
};

const postColumns = createColumnHelper<DataTableFeatures,Intervention>();

const columnConfig = [
  { accessor: "date", header: "Date" },
  { accessor: "poste", header: "Electrical Post" },
  { accessor: "type", header: "Intervention" },
  { accessor: "technician", header: "Technician" },
  { accessor: "status", header: "Status" },
] as const satisfies {
  accessor: keyof Intervention;
  header: string;
}[];

export const columns = postColumns.columns(
  columnConfig.map(({ accessor, header }) =>
    postColumns.accessor(accessor, { header })
  )
);
