const projectCity = document.querySelector("main[data-city]").dataset.city;
const cityForm = document.querySelector("#contact-form form");
const details = cityForm.querySelector("textarea");
details.placeholder = "Which rooms are you working on, and what would you like to change?";
details.closest("label").insertAdjacentHTML("beforebegin", `
  <label>Project city<input name="Project city" autocomplete="off"></label>
  <label>Project type
    <select name="Project type">
      <option value="">Choose a project type</option>
      <option>Kitchen cabinets</option>
      <option>Bathroom vanities</option>
      <option>Built-ins and shelving</option>
      <option>Closets and laundry storage</option>
      <option>Architectural millwork</option>
      <option>Commercial cabinetry</option>
      <option>Multiple rooms</option>
      <option>Other</option>
    </select>
  </label>`);
cityForm.elements["Project city"].defaultValue = projectCity;
cityForm.elements["_url"].value = document.querySelector('link[rel="canonical"]').href;
