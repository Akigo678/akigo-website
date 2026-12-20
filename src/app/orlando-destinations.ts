export type Destination = {
  id: string;
  name: string;
  area: string;
  address: string;
  point: readonly [number, number];
  note?: string;
};

export const destinations: ReadonlyArray<{ name: string; places: ReadonlyArray<Destination> }> = [
  { name: "Attractions", places: [
    { id: "lake-eola", name: "Lake Eola Park", area: "Downtown Orlando", address: "512 E Washington St, Orlando, FL 32801", point: [28.544, -81.3717] },
    { id: "universal", name: "Universal Studios Florida", area: "Universal Orlando Resort", address: "6000 Universal Blvd, Orlando, FL 32819", point: [28.4752, -81.467] },
    { id: "icon-park", name: "ICON Park", area: "International Drive", address: "8375 International Dr, Orlando, FL 32819", point: [28.4432, -81.4693] },
  ] },
  { name: "Transport", places: [
    { id: "mco", name: "Orlando International Airport (MCO)", area: "Orlando International Airport", address: "1 Jeff Fuqua Blvd, Orlando, FL 32827", point: [28.4312, -81.3081], note: "Choose the correct terminal and drop-off zone before booking." },
    { id: "church-street", name: "Church Street SunRail Station", area: "Downtown Orlando", address: "99 W South St, Orlando, FL 32801", point: [28.539, -81.3807] },
  ] },
  { name: "Hotels", places: [
    { id: "hyatt", name: "Hyatt Regency Orlando", area: "International Drive", address: "9801 International Dr, Orlando, FL 32819", point: [28.4273, -81.4672] },
    { id: "beauden", name: "Hotel Beauden", area: "Downtown Orlando", address: "325 S Orange Ave, Orlando, FL 32801", point: [28.5387, -81.3786] },
  ] },
  { name: "Entertainment", places: [
    { id: "kia", name: "Kia Center", area: "Downtown Orlando", address: "400 W Church St, Orlando, FL 32801", point: [28.5392, -81.3839] },
    { id: "dr-phillips", name: "Dr. Phillips Center", area: "Downtown Orlando", address: "445 S Magnolia Ave, Orlando, FL 32801", point: [28.5373, -81.3761] },
  ] },
  { name: "Food & drink", places: [
    { id: "east-end", name: "East End Market", area: "Audubon Park", address: "3201 Corrine Dr, Orlando, FL 32803", point: [28.5683, -81.3438] },
  ] },
];

export function mapUrls([lat, lng]: Destination["point"]) {
  const bbox = [lng - .015, lat - .01, lng + .015, lat + .01].map(v => v.toFixed(5)).join(",");
  const params = new URLSearchParams({ bbox, layer: "mapnik", marker: `${lat},${lng}` });
  const map = new URLSearchParams({ mlat: String(lat), mlon: String(lng) });
  return {
    embedded: `https://www.openstreetmap.org/export/embed.html?${params}`,
    open: `https://www.openstreetmap.org/?${map}#map=15/${lat}/${lng}`,
  };
}

export function prefillOrlandoDropoff(place: Destination, doc: Document) {
  const planner = doc.querySelector("#ride-planner akigo-ride-planner, akigo-ride-planner#ride-planner");
  const controls = planner?.shadowRoot;
  const field = controls?.querySelector<HTMLInputElement>('input[name="dropoff"]');
  if (!planner || !field || field.disabled || field.readOnly) return false;

  // Trigger the planner's normal input handling without submitting an estimate or ride.
  field.value = `${place.name}, ${place.address}`;
  field.dispatchEvent(new Event("input", { bubbles: true }));
  planner.scrollIntoView({ block: "center" });
  const pickup = controls?.querySelector<HTMLInputElement>('input[name="pickup"]');
  const focus = pickup && !pickup.value.trim() && !pickup.disabled ? pickup : field;
  focus.focus({ preventScroll: true });
  return true;
}
