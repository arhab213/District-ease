"use client"
import { Input } from "@/components/ui/input";
import { DataTableFeatures } from "@/lib/core/config/data-table-features";
import { mapPostToTable } from "../helper/map-post-to-table-form-post";
import type { Table as TanStackTable } from "@tanstack/react-table";
import { Search } from "lucide-react";

type PostTableRow = ReturnType<typeof mapPostToTable>

interface DistrictFilterProps {
  table:TanStackTable<DataTableFeatures, PostTableRow>;
}

export default function DistrictFilter({
 table
}: DistrictFilterProps) {
  return (
    <div className="relative w-64">
    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

    <Input
      placeholder="Filter posts..."
      value={(table.getColumn("post")?.getFilterValue() as string) ?? ""}
      onChange={(event) =>
        table.getColumn("post")?.setFilterValue(event.target.value)
      }
      className="h-9 rounded-md bg-background pl-9"
    />
  </div>

  );
}