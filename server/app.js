var express = require('express');
const fs = require('fs');
var cors = require('cors');

var app = express();
app.use(cors());

// Load Indian Diaspora data
var diasporaData = require('./diaspora_data.json');
var countryList = require('./country_list.json');

app.get('/', function (req, res) {
    var total_diaspora = 0;
    var total_nri = 0;
    var total_pio = 0;

    var formatted_data = countryList.map(country => {
        // Find if we have diaspora data for this country
        var diaspora = diasporaData.find(d => d.code === country.code) || { total: 0, nri: 0, pio: 0 };
        
        total_diaspora += diaspora.total;
        total_nri += diaspora.nri;
        total_pio += diaspora.pio;

        // Use flagcdn for reliable flags
        var flag = `https://flagcdn.com/w80/${country.code.toLowerCase()}.png`;
        
        return {
            country: country.country === 'US' ? 'United States' : country.country,
            code: country.code,
            flag: flag,
            coordinates: country.coordinates,
            confirmed: diaspora.total, 
            deaths: diaspora.nri,
            recovered: diaspora.pio,
            states: [] 
        };
    });

    var response = {
        total_confirmed: total_diaspora,
        total_deaths: total_nri,
        total_recovered: total_pio,
        last_date_updated: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase(),
        country_statistics: formatted_data.sort((a, b) => b.confirmed - a.confirmed)
    };

    res.json(response);
});

app.get('/markers.geojson', function (req, res) {
    // Only show markers for countries that have diaspora data to avoid cluttering the map with zeros
    var features = diasporaData.map((item, index) => {
        return {
            type: "Feature",
            geometry: {
                type: "Point",
                coordinates: [item.long, item.lat]
            },
            properties: {
                key: index,
                country: item.country,
                name: item.country,
                address: item.country,
                confirmed: item.total,
                deaths: item.nri,
                recovered: item.pio,
                total_cases: item.total,
                flag: `https://flagcdn.com/w40/${item.code.toLowerCase()}.png`
            }
        };
    });
    res.json(features);
});

app.listen(9000, function () {
    console.log('Indian Diaspora Tracker API listening on port 9000!');
});

