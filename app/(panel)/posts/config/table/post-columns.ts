"use client"
import { createColumnHelper } from "@tanstack/react-table"
import { type DataTableFeatures } from "@/lib/core/config/data-table-features";


export type Post = {
  id: string;
  manoeuvrier: string;
  post: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  district: string;
};


const postColumns = createColumnHelper<DataTableFeatures, Post>()


const columnConfig = [
  { accessor: "post", header: "Post" },
  { accessor: "district", header: "District" },
  { accessor: "manoeuvrier", header: "Manoeuvrier" },
  { accessor: "status", header: "Status" },
  { accessor: "amount", header: "Amount" },
] as const satisfies {
  accessor: keyof Post;
  header: string;
}[];

export const columns = postColumns.columns(
  columnConfig.map(({ accessor, header }) =>
    postColumns.accessor(accessor, { header })
  )
);