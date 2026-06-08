import ReservationForm from "./ReservationForm";
import VehicleOption from "./VehicleOptions";
import { useActionData, useNavigation } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function Reservation(){
    
            
            const actionData = useActionData(); // Automatically catches API arrays or success responses
            const navigation = useNavigation();

          // 1. Keep track of the selected vehicle in the parent state
    const [selectedVehicle, setSelectedVehicle] = useState("");

    // 1. Create a reference to the form element
    const formRef = useRef(null);

    const hasVehicles = Array.isArray(actionData);
    const isSuccess = actionData?.success;

    useEffect(() => {
        
        if (isSuccess) {
            toast.success("Reservation confirmed successfully!");
            formRef.current?.reset();
            setSelectedVehicle("");
        }
    }, [isSuccess]);

    return (
        <div className="reservation-page">
            <Form method="post">
                
                {/* Always Visible */}
                <ReservationForm />

                {/* 2. Displays when search results return from the action */}
                {hasVehicles && (
                    <VehicleOptions 
                        vehicles={actionData} 
                        selectedVehicle={selectedVehicle}
                        setSelectedVehicle={setSelectedVehicle}
                    />
                )}

                {/* 3. ONLY displays once a vehicle radio button has been clicked */}
                {hasVehicles && selectedVehicle && (
                    <CustomerForm isSubmitting={navigation.state === "submitting"} />
                )}

            </Form>
        </div>
    )


    export async function reservationAction({ request }) {
    const formData = await request.formData();
    const intent = formData.get("intent");

    // Execution block for fetching cars
    if (intent === "search_vehicles") {
        const searchPayload = {
            licenseNo: formData.get("licenseno"),
            startDate: formData.get("startdate"),
            endDate: formData.get("enddate"),
            apprxdailymileage: formData.get("apprxdailymileage"),
            dateOfBirth: formData.get("dateofbirth"),
        };

        const response = await fetch("YOUR_SEARCH_API_URL", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(searchPayload),
        });
        return await response.json(); // Returns the array directly to useActionData()
    }

    // Execution block for final reservation submission
    if (intent === "confirm_reservation") {
        const finalPayload = {
            licenseNo: formData.get("licenseno"),
            startDate: formData.get("startdate"),
            endDate: formData.get("enddate"),
            apprxdailymileage: formData.get("apprxdailymileage"),
            dateOfBirth: formData.get("dateofbirth"),
            vehicleType: formData.get("selectedVehicleType"),
            customerName: formData.get("customerName"),
            address: formData.get("address"),
        };

        const response = await fetch("/api/reservation/vehicle/reserve", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(finalPayload),
        });

        if (response.ok) {
            return { success: true };
        }
    }
    return null;
}
}