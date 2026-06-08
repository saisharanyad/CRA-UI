

export default function VehicleOptions({ vehicles, selectedVehicle, setSelectedVehicle }) {
  return (
    <div className="vehicles-section">
      <h2>Available Vehicles</h2>
      <div className="vehicles-grid">
        {vehicles.map((car) => (
          <label key={car.vehicleType} className="vehicle-card">
            <input 
              type="radio" 
              name="selectedVehicleType" 
              value={car.vehicleType} 
              checked={selectedVehicle === car.vehicleType}
              onChange={(e) => setSelectedVehicle(e.target.value)} // Updates parent state
              required 
            />
            <div className="card-details">
              <h3>{car.vehicleType.replace('_', ' ')}</h3>
              <p>Total Cost: <strong>${car.totalCost.toFixed(2)}</strong></p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}


/**export default function VehicleOption ({vehicleOptions}) {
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
}**/