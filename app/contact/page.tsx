import { business } from "@/app/config";

export default function ContactPage() {
  return (
    <div className="page-section page-shell dark-cta-section">
      <div className="container section-stack narrow">
        <div className="section-head narrow white-head">
          <span className="section-label">REQUEST A QUOTE</span>
          <h1 className="section-title">WHAT CAN WE HELP WITH?</h1>
        </div>

        <div className="quote-block">
          <div className="quote-form-wrap">
            <form className="quote-form">
              <div className="field-grid">
                <label>
                  <span>FULL NAME</span>
                  <input type="text" name="fullName" required />
                </label>
                <label>
                  <span>PHONE NUMBER</span>
                  <input type="tel" name="phone" required />
                </label>
                <label>
                  <span>EMAIL</span>
                  <input type="email" name="email" />
                </label>
                <label>
                  <span>SERVICE</span>
                  <input type="text" name="service" required />
                </label>
                <label className="full-width">
                  <span>PROJECT DESCRIPTION</span>
                  <textarea name="description" required rows={5} />
                </label>
                <label>
                  <span>PROPERTY TYPE</span>
                  <input type="text" name="propertyType" />
                </label>
                <label>
                  <span>PROJECT ADDRESS</span>
                  <input type="text" name="address" />
                </label>
                <label>
                  <span>OPTIONAL PHOTO</span>
                  <input type="file" name="photo" />
                </label>
                <label>
                  <span>PREFERRED CONTACT METHOD</span>
                  <select name="contactMethod">
                    <option>Phone</option>
                    <option>Email</option>
                    <option>Text</option>
                  </select>
                </label>
              </div>
              <button type="submit" className="primary-button quote-submit">REQUEST MY QUOTE →</button>
            </form>
          </div>
        </div>

        <div className="cta-row compact-row">
          <a href="/contact" className="primary-button">REQUEST A QUOTE</a>
          <a href={business.telLink} className="secondary-button light">CALL {business.displayPhone}</a>
        </div>
      </div>
    </div>
  );
}
