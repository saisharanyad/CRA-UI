export default function ReservationForm() {
  return (
    <div className="search-section">
      <h2>Find a Vehicle</h2>
      
      <div className="input-row">
        <input type="text" name="licenseno" required placeholder="License Number" />
        <input type="date" name="startdate" required />
        <input type="date" name="enddate" required />
        <input type="number" name="apprxdailymileage" required placeholder="Daily Mileage" />
        <input type="date" name="dateofbirth" required />
      </div>

      {/* Clicking this submits the form with the search intent */}
      <button 
        type="submit" 
        name="intent" 
        value="search_vehicles" 
        className="search-button"
      >
        Search Available Vehicles
      </button>
    </div>
  );
}
