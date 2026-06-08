export default function ReservationForm(){
    return (
        <div>
           
           <form>
               <label htmlFor="name">Name:</label>
               <input type="text" id="name" name="name" />

               <label htmlFor="email">Email:</label>
               <input type="email" id="email" name="email" />

               <label htmlFor="date">Date:</label>
               <input type="date" id="date" name="date" />

               <button type="submit">Get Quotation</button>
           </form>
        </div>
    );
}   