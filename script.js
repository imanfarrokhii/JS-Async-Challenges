'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

// NEW COUNTRIES API URL (use instead of the URL shown in videos):
// https://restcountries.com/v2/name/portugal

// NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

///////////////////////

// Country Rendering
const renderCountry = function (data, className = '') {
  const html = `
    <article class="country ${className}">
      <img class="country__img" src="${data.flag.url_svg}" />
      <div class="country__data">
        <h3 class="country__name">${data.names.common}</h3>
        <h4 class="country__region">${data.region}</h4>
        <p class="country__row"><span>👫</span>${
          Math.round((data.population / 1000000) * 10) / 10
        }M people</p>
        <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
        <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
      </div>
    </article>
  `;

  countriesContainer.insertAdjacentHTML('beforeend', html);
};

// Error Handling
const renderError = function (msg) {
  countriesContainer.insertAdjacentText('beforeend', msg);
};

/////////////////////////////// Our First AJAX Call: XMLHttpRequest...

const getCountryAndNeighbor = function (country) {
  // AJAX call country 1
  const requestXML = new XMLHttpRequest();
  requestXML.open(
    'GET',
    `https://api.restcountries.com/countries/v5/names.common/${country}`,
  );
  requestXML.setRequestHeader(
    'Authorization',
    'Bearer rc_live_46126ba1fe7d45c7a496a5a78c02dd84',
  );
  requestXML.send();

  requestXML.addEventListener('load', function () {
    let data = JSON.parse(this.responseText);
    data = data.data.objects[0];
    console.log(data);

    // Render country 1
    renderCountry(data);

    // Get neighbour country (2)
    const neighbour = data.borders?.[0];

    // AJAX call country 2
    const requestXML2 = new XMLHttpRequest();
    requestXML2.open(
      'GET',
      `https://api.restcountries.com/countries/v5/codes.alpha_3/${neighbour}`,
    );
    requestXML2.setRequestHeader(
      'Authorization',
      'Bearer rc_live_46126ba1fe7d45c7a496a5a78c02dd84',
    );
    requestXML2.send();

    requestXML2.addEventListener('load', function () {
      let data2 = JSON.parse(this.responseText);
      data2 = data2.data.objects[0];
      console.log(data2);

      // Render country 2
      renderCountry(data2, 'neighbour');
    });
  });
};

// getCountryAndNeighbor('United States');

/////////////////////////////// Our First Fetch Call: Promise...

// const getCountryData = function (country) {
//   const request = fetch(
//     `https://api.restcountries.com/countries/v5/names.common/${country}`,
//     {
//       headers: {
//         Authorization: 'Bearer rc_live_46126ba1fe7d45c7a496a5a78c02dd84',
//       },
//     },
//   )
//     .then(function (response) {
//       console.log(response);
//       return response.json();
//     })
//     .then(function (data) {
//       data = data.data.objects;
//       console.log(data);
//       renderCountry(data[0]);
//     });
// };

const getCountryData = function (country) {
  // Country 1
  fetch(`https://api.restcountries.com/countries/v5/names.common/${country}`, {
    headers: {
      Authorization: 'Bearer rc_live_46126ba1fe7d45c7a496a5a78c02dd84',
    },
  })
    .then(response => {
      return response.json();
    })
    .then(data => {
      data = data.data.objects;
      renderCountry(data[0]);
      const neighbour = data[0].borders?.[0];

      // Country 2
      return fetch(
        `https://api.restcountries.com/countries/v5/codes.alpha_3/${neighbour}`,
        {
          headers: {
            Authorization: 'Bearer rc_live_46126ba1fe7d45c7a496a5a78c02dd84',
          },
        },
      );
    })
    .then(response => {
      return response.json();
    })
    .then(data => {
      data = data.data.objects;
      renderCountry(data[0], 'neighbour');
    })
    .catch(err => {
      console.error(`${err} 💥💥💥`);
      renderError(`Something went wrong 💥💥 ${err.message}. Try again!`);
    })
    .finally(() => {
      countriesContainer.style.opacity = 1;
    });
};

btn.addEventListener('click', function () {
  getCountryData('Portugal');
});
