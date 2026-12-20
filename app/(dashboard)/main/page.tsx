import ElectricalNetworkMap from "../_components/ElectricalNetworkMap";
import LastInterventionsTable from "../_components/LastInterventionsTable";

export default function Page() {
    return (
      <>
       <div className="flex flex-col ">
       <span className="m-5 text-2xl ">Check the electrical post ...</span>
       <ElectricalNetworkMap />
      </div>

       <div className="flex flex-col ">
       <span className="m-5 text-2xl ">The last intervention made on field...</span>
       <LastInterventionsTable />
      </div>
      </>
     
    );
  }