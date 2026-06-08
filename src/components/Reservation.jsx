import ReservationForm from "./ReservationForm";
import VehicleOption from "./VehicleOptions";

export default function Reservation(){
    return (
        <div>
            <h2>Get Quotations - Fill the form below to receive quotations for your reservation.</h2>
            

            <ReservationForm />

            <VehicleOption />
        </div>
    );
}