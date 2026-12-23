
import { Button } from "@/components/ui/button";

interface PaginationProps {
  pageIndex: number;
  pageSize: number;
  pageCount: number;
  rowCount: number;
  canPreviousPage: boolean;
  canNextPage: boolean;
  onPageChange: (pageIndex: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export default function Pagination({
  pageIndex,
  pageSize,
  pageCount,
  rowCount,
  canPreviousPage,
  canNextPage,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3">

      <div className="text-sm text-muted-foreground">
        Page {pageIndex + 1} of {pageCount}
        {" · "}
        {rowCount} records
      </div>

      <div className="flex items-center gap-2">

        <select
          value={pageSize}
          onChange={(e) =>
            onPageSizeChange(Number(e.target.value))
          }
          className="border rounded-md px-2 py-1 text-sm"
        >
          {[15,25, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size} per page
            </option>
          ))}
        </select>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(pageIndex - 1)}
          disabled={!canPreviousPage}
        >
          Previous
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(pageIndex + 1)}
          disabled={!canNextPage}
        >
          Next
        </Button>

      </div>
    </div>
  );
}
