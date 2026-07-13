import { Link } from "react-router-dom";
import "../styles/PropertyCard.css";

function PropertyCard({
property,
favorites,
toggleFavorite
}) {

const liked=favorites.includes(property.id);

return(

<div className="property-card">

<div style={{position:"relative"}}>

<img
src={property.image}
alt={property.name}
className="property-image"
/>

<button
onClick={()=>toggleFavorite(property.id)}
style={{
position:"absolute",
top:"15px",
right:"15px",
width:"45px",
height:"45px",
borderRadius:"50%",
border:"none",
fontSize:"24px",
cursor:"pointer",
background:"white"
}}
>

{liked?"❤️":"🤍"}

</button>

</div>

<div className="property-content">

<span className="property-type">
{property.type}
</span>

<h2>{property.name}</h2>

<p className="price">
{property.price}
</p>

<p>📍 {property.location}</p>

<div className="property-info">

<span>
🛏 {property.bedrooms} Beds
</span>

<span>
🛁 {property.bathrooms} Baths
</span>

</div>

<p>📐 {property.area}</p>

<Link to={`/property/${property.id}`}>

<button className="details-btn">

View Details

</button>

</Link>

</div>

</div>

);

}

export default PropertyCard;