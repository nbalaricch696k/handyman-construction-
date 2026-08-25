import { serviceAreaCities } from "@/app/config";

export default function ServiceAreaPage() {
  return (
    <div className="page-section page-shell">
      <div className="container section-stack narrow">
        <div className="section-head narrow">
          <span className="section-label">WHERE WE WORK</span>
          <h1 className="section-title">ACROSS CENTRAL OHIO</h1>
        </div>

        <p className="lede">
          Handyman Professionals and Construction LLC serves Columbus and surrounding Central Ohio communities.
        </p>
        <p className="lede">
          Not sure if your property is within the service area? Send your address and we’ll confirm.
        </p>

        <div className="map-card" aria-label="Central Ohio service area map">
          <div className="map-grid" aria-hidden="true" />
          <div className="map-pin pin-1" />
          <div className="map-pin pin-2" />
          <div className="map-pin pin-3" />
          <div className="map-pin pin-4" />
          <div className="map-pin pin-5" />
          <div className="map-label label-1">Columbus</div>
          <div className="map-label label-2">Dublin</div>
          <div className="map-label label-3">Hilliard</div>
          <div className="map-label label-4">Westerville</div>
          <div className="map-label label-5">Gahanna</div>
        </div>

        <div className="city-buttons">
          {serviceAreaCities.map((city) => (
            <button key={city} type="button" className="city-button">
              {city.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
