"use client";

import { useTable } from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";

import { features } from "./table-features";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Intervention = {
  date: string;
  poste: string;
  type: string;
  technician: string;
  status: "Completed" | "In progress" | "Pending";
};

const data: Intervention[] = [
  {
    date: "2026-11-25",
    poste: "POSTE-001",
    type: "Maintenance",
    technician: "Ahmed",
    status: "Completed",
  },
  {
    date: "2026-11-24",
    poste: "POSTE-002",
    type: "Inspection",
    technician: "Mohamed",
    status: "In progress",
  },
  {
    date: "2026-11-23",
    poste: "POSTE-003",
    type: "Repair",
    technician: "Yacine",
    status: "Pending",
  },
];

const columns: ColumnDef<typeof features, Intervention>[] = [
  {
    accessorKey: "date",
    header: "Date",
  },
  {
    accessorKey: "poste",
    header: "Electrical Post",
  },
  {
    accessorKey: "type",
    header: "Intervention",
  },
  {
    accessorKey: "technician",
    header: "Technician",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
];

export default function LastInterventionsTable() {
  const table = useTable({
    features,
    columns,
    data,
  });

  return (
    <div className="w-[calc(100%-2rem)] mx-auto mb-10 rounded-xl border">
      <div className="p-4">
        <h3 className="text-lg font-semibold">
          Last Interventions
        </h3>
        <p className="text-sm text-muted-foreground">
          Recently performed electrical network interventions
        </p>
      </div>

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}