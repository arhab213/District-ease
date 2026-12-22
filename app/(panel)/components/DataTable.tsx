"use client"

import { useTable, type ColumnDef, type RowData, type ColumnFiltersState,type Table as TanstackTable} from "@tanstack/react-table"

import {
  Table ,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { features, type DataTableFeatures} from "@/lib/core/config/data-table-features"
import Pagination from "./Pagination"
import { useState } from "react"

interface DataTableProps<TData extends RowData> {
  columns: ColumnDef<DataTableFeatures, TData>[]
  data: TData[],
  renderToolbar?: (table: TanstackTable<DataTableFeatures, TData>) => React.ReactNode;
}

export function DataTable<TData extends RowData>({
  columns,
  data,
  renderToolbar
}: DataTableProps<TData>) {

  const [columnFilters, setColumnFilters] =
  useState<ColumnFiltersState>([])

  const table = useTable({
    features,
    data,
    columns, 
    state: {
      columnFilters,
    },
    onColumnFiltersChange: setColumnFilters,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 15,
      },
    },
  })

  return (
    <div className="overflow-hidden rounded-md border mx-5 my-10">
     <div className="flex gap-5 m-2">
     {renderToolbar?.(table)}
     </div>
      <Table>
   
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}

     
        </TableBody>
      </Table>

      <Pagination
        pageIndex={table.state.pagination.pageIndex}
        pageSize={table.state.pagination.pageSize}
        pageCount={table.getPageCount()}
        rowCount={table.getRowCount()}
        canPreviousPage={table.getCanPreviousPage()}
        canNextPage={table.getCanNextPage()}
        onPageChange={table.setPageIndex}
        onPageSizeChange={table.setPageSize}
      />
    </div>
  )
}