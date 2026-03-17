import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
    // console.log(country.area.area)
    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        // Option - 1 basic -->
        // if(visited){
            //     setVisited(false)
            // }else{
                //     setVisited(true)
                // }
                // Option - 2 -->
                // setVisited(visited ? false : true)
                // Option - 2 -->
                setVisited(!visited);
                handleVisitedCountries(country)
    }

    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} K.M ({country.area.area > 300000 ? "Big Country" : 'Small Country'})</p>
            <button onClick={handleVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
            <br />
            <button onClick={() =>{handleVisitedFlag(country.flags.flags.png)}}>
                Add Visited Flag
            </button>
        </div>
    );
};

export default Country;