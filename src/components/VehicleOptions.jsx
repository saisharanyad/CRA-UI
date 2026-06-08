
export default function VehicleOption ({vehicleOptions}) {
    return (
       <div>
        <span> Vehicle Options !!</span>
            <div id="vehicle-options">
                    {
                        vehicleOptions.map((option, index) => (
                            <div key={index} className="option">  
                                <h3>Vehicle Type - {option.vehicleType}</h3>
                                <p>Start Date: {option.startDate}</p>
                                <p>End Date: {option.endDate}</p>
                                <p>Per Day Mileage: {option.perDayMileage}</p>
                                <p>Total Cost: {option.totalCost}</p>
                                <p>Availability: {option.isAvailable}</p>
                            </div>
                        ))
                    }
                </div>
        </div>
    );
}