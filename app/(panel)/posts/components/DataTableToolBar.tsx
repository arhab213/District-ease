import type { Table as TanStackTable } from "@tanstack/react-table";
import type { DataTableFeatures } from "@/lib/core/config/data-table-features";
import { mapPostToTable } from "../utils/helper/map-post-to-table-form-post";
import DistrictFilter from "../utils/filters/DistrictFilter";
import PostFilter from "../utils/filters/PostFilter";
import ConnectionTypeFilter from "../utils/filters/ConnectionTypeFilter";


type PostTableRow = ReturnType<typeof mapPostToTable>

interface PostsToolbarProps {
  table: TanStackTable<DataTableFeatures, PostTableRow>;
}

export default function PostsToolbar({ table }: PostsToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">

      {/* Post filter */}

      <DistrictFilter table={table}/>

      {/* District filter */}

      <PostFilter table={table}/>

      {/* Connection Type Filter */}

      <ConnectionTypeFilter table={table}/>

    </div>
  );
}