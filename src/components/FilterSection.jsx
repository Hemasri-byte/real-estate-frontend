import "../styles/FilterSection.css";

function FilterSection() {
  return (

    <section className="filters">

      <select>

        <option>Property Type</option>

        <option>Apartment</option>

        <option>Villa</option>

        <option>Independent House</option>

        <option>Commercial</option>

      </select>

      <select>

        <option>Bedrooms</option>

        <option>1 BHK</option>

        <option>2 BHK</option>

        <option>3 BHK</option>

        <option>4+ BHK</option>

      </select>

      <select>

        <option>Price</option>

        <option>Low → High</option>

        <option>High → Low</option>

      </select>

    </section>

  );
}

export default FilterSection;