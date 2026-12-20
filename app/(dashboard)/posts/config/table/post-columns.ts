"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "../../../_components/data-table-features/data-table-features"


export type Payment = {
  id: string
  manoeuvrier:string
  post: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  adress : string
}


const postColumns = createColumnHelper<DataTableFeatures, Payment>()

export const columns = postColumns.columns([
  postColumns.accessor("post", {
    header: "Post",
  }),
  postColumns.accessor("adress", {
    header: "Adress",
  }),
  postColumns.accessor("manoeuvrier", {
    header: "Manoeuvrier",
  }),
  postColumns.accessor("status", {
    header: "Status",
  }),
])