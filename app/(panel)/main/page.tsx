import Map from "../_components/Map";
import { DataTable } from "../_components/DataTable";
import {columns} from "./config/table/interventions-columns"
 
export default function Page() {
    return (
      <>
       <div className="flex flex-col ">
       <span className="m-5 text-2xl ">Check the electrical post ...</span>
       <Map />
      </div>

       <div className="flex flex-col ">
       <span className="m-5 text-2xl ">The last intervention made on field...</span>
       <DataTable columns={columns} data={ [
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
  ]}/>
      </div>
      </>
     
    );
  }