"use client"

import { DataTable } from "../_components/DataTable";
import { columns } from "./config/table/post-columns"
import { usePosts } from "./hooks/usePosts";
import { mapPostToTable } from "./utils/helper/map-post-to-table-form-post";

export default function Page() {
  const {data} = usePosts()
  const posts = data?.map(mapPostToTable) ?? []

    return <>
    <h1 className="m-5 text-2xl">cherchez votre poste ci dessou ...</h1>
        <DataTable columns={columns} data={ posts} />
    </>;
  }
