"use client"
import { createColumnHelper, FilterFnOption } from "@tanstack/react-table"
import { type DataTableFeatures } from "@/lib/core/config/data-table-features";
import { PostResponseType } from "../../schema/PostResponseSchema";

const postColumns = createColumnHelper<DataTableFeatures, PostResponseType>()


const columnConfig = [
  { accessor: "post", header: "Post", filterFn: "includesString"},
  { accessor: "district", header: "District",filterFn: "includesString" },
  { accessor: "connectionType", header: "Connection Type",filterFn: "includesString" },
  { accessor: "address", header: "Address",filterFn: "includesString" },
] as const satisfies {
  accessor: keyof PostResponseType;
  header: string;
  filterFn?: FilterFnOption<DataTableFeatures, PostResponseType>;
}[];

export const columns = postColumns.columns(
  columnConfig.map(({ accessor, header }) =>
    postColumns.accessor(accessor, { header })
  )
);