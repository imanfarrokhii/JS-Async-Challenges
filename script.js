'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

// NEW COUNTRIES API URL (use instead of the URL shown in videos):
// https://restcountries.com/v2/name/portugal

// NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

///////////////////////////////////////

const getCountryData = function (country) {
  const request = new XMLHttpRequest();
  request.open(
    'GET',
    `https://api.restcountries.com/countries/v5/names.common/${country}`,
  );
  request.setRequestHeader(
    'Authorization',
    'Bearer rc_live_46126ba1fe7d45c7a496a5a78c02dd84',
  );
  request.send();

  request.addEventListener('load', function () {
    let data = JSON.parse(this.responseText);
    data = data.data.objects[0];
    console.log(data);

    const html = `
    <article class="country">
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
    countriesContainer.style.opacity = 1;
  });
};

getCountryData('Russia');
getCountryData('United States');
getCountryData('China');
