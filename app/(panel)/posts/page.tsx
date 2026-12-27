"use client"

import { DataTable } from "../components/DataTable";
import PostsToolbar from "./components/DataTableToolBar";
import { columns } from "./config/table/post-columns"
import { usePosts } from "./hooks/usePosts";
import { mapPostToTable } from "./utils/helper/map-post-to-table-form-post";

export default function Page() {
  const {data} = usePosts()
  const posts = data?.map(mapPostToTable) ?? []

    return <>
    <h1 className="m-5 text-2xl">cherchez votre poste ci dessou ...</h1>

  <DataTable
   columns={columns}
   data={posts}
   renderToolbar={(table) => <PostsToolbar table={table} />}
  />   
    </>;
  }
