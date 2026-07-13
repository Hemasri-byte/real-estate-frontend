import { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import FilterSection from "../components/FilterSection";
import PropertyCard from "../components/PropertyCard";
import Footer from "../components/Footer";

import properties from "../data/properties";

function Home() {

const [search,setSearch]=useState("");
const [type,setType]=useState("");
const [bedroom,setBedroom]=useState("");
const [sort,setSort]=useState("");

const [favorites,setFavorites]=useState([]);

const toggleFavorite=(id)=>{

if(favorites.includes(id)){
setFavorites(favorites.filter(item=>item!==id));
}
else{
setFavorites([...favorites,id]);
}

};

let filteredProperties=properties.filter(property=>{

const matchesSearch=
property.name.toLowerCase().includes(search.toLowerCase())||
property.location.toLowerCase().includes(search.toLowerCase());

const matchesType=
type===""||property.type===type;

const matchesBedroom=
bedroom===""||property.bedrooms===Number(bedroom);

return matchesSearch&&matchesType&&matchesBedroom;

});

if(sort==="low"){
filteredProperties.sort((a,b)=>a.priceValue-b.priceValue);
}

if(sort==="high"){
filteredProperties.sort((a,b)=>b.priceValue-a.priceValue);
}

return(
<>

<Navbar/>

<Hero/>

<SearchBar
search={search}
setSearch={setSearch}
/>

<FilterSection
type={type}
setType={setType}
bedroom={bedroom}
setBedroom={setBedroom}
sort={sort}
setSort={setSort}
/>

<h2 style={{
textAlign:"center",
margin:"60px 0",
fontSize:"48px"
}}>
Featured Properties
</h2>

<div style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",
gap:"30px",
padding:"40px"
}}>

{filteredProperties.map(property=>(

<PropertyCard
key={property.id}
property={property}
favorites={favorites}
toggleFavorite={toggleFavorite}
/>

))}

</div>

<Footer/>

</>

);

}

export default Home;