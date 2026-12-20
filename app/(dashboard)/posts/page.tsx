import { DataTable } from "../_components/DataTable";
import { columns } from "./config/table/post-columns"

export default function Page() {
    return <>
    <h1 className="m-5 text-2xl">cherchez votre poste ci dessou ...</h1>
   <DataTable columns={columns} data={[
      {
        id: "728ed52f",
        post: "3333",
        amount:300,
        status: "pending",
        adress: "ramdania", 
        manoeuvrier : "tingali",
      }
    ]} />
    </>;
  }
