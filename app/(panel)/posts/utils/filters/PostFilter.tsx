"use client"
import { Input } from "@/components/ui/input";
import { MapPin } from "lucide-react";
import { DataTableFeatures } from "@/lib/core/config/data-table-features";
import { mapPostToTable } from "../helper/map-post-to-table-form-post";
import type { Table as TanStackTable } from "@tanstack/react-table";

type PostTableRow = ReturnType<typeof mapPostToTable>

interface PostFilterProps {
  table:TanStackTable<DataTableFeatures, PostTableRow>;
}

export default function PostFilter({
  table
}: PostFilterProps) {
  return (
    <div className="relative w-64">
    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

    <Input
      placeholder="Filter districts..."
      value={
        (table.getColumn("district")?.getFilterValue() as string) ?? ""
      }
      onChange={(event) =>
        table.getColumn("district")?.setFilterValue(event.target.value)
      }
      className="h-9 rounded-md bg-background pl-9"
    />
  </div>
  );
}