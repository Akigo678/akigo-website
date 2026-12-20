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
    { id: "epic", name: "Universal Epic Universe", area: "Universal Orlando Resort", address: "1001 Epic Blvd, Orlando, FL 32819", point: [28.4422, -81.449] },
    { id: "epcot", name: "EPCOT", area: "Walt Disney World", address: "200 Epcot Center Dr, Lake Buena Vista, FL 32830", point: [28.3764, -81.5493] },
    { id: "seaworld", name: "SeaWorld Orlando", area: "International Drive area", address: "7007 Sea World Dr, Orlando, FL 32821", point: [28.4114, -81.4618] },
  ] },
  { name: "Transport", places: [
    { id: "mco", name: "Orlando International Airport (MCO)", area: "Orlando International Airport", address: "1 Jeff Fuqua Blvd, Orlando, FL 32827", point: [28.4312, -81.3081], note: "Choose the correct terminal and drop-off zone before booking." },
    { id: "church-street", name: "Church Street SunRail Station", area: "Downtown Orlando", address: "99 W South St, Orlando, FL 32801", point: [28.539, -81.3807] },
    { id: "brightline", name: "Brightline Orlando Station", area: "Near MCO Terminal C", address: "10705 Jeff Fuqua Blvd, Orlando, FL 32827", point: [28.4145, -81.3082] },
    { id: "sfb", name: "Orlando Sanford International Airport (SFB)", area: "Sanford", address: "1200 Red Cleveland Blvd, Sanford, FL 32773", point: [28.7751, -81.2432] },
    { id: "winter-park", name: "Winter Park SunRail & Amtrak", area: "Winter Park", address: "148 W Morse Blvd, Winter Park, FL 32789", point: [28.5971, -81.35186] },
  ] },
  { name: "Hotels", places: [
    { id: "hyatt", name: "Hyatt Regency Orlando", area: "International Drive", address: "9801 International Dr, Orlando, FL 32819", point: [28.4273, -81.4672] },
    { id: "beauden", name: "Hotel Beauden", area: "Downtown Orlando", address: "325 S Orange Ave, Orlando, FL 32801", point: [28.5387, -81.3786] },
    { id: "rosen", name: "Rosen Shingle Creek", area: "Universal Boulevard", address: "9939 Universal Blvd, Orlando, FL 32819", point: [28.4257, -81.4345] },
    { id: "cabana", name: "Universal Cabana Bay Beach Resort", area: "Universal Orlando Resort", address: "6550 Adventure Way, Orlando, FL 32819", point: [28.4657, -81.4731] },
    { id: "caribe", name: "Caribe Royale Orlando", area: "World Center Drive", address: "8101 World Center Dr, Orlando, FL 32821", point: [28.35965, -81.49346] },
  ] },
  { name: "Entertainment", places: [
    { id: "kia", name: "Kia Center", area: "Downtown Orlando", address: "400 W Church St, Orlando, FL 32801", point: [28.5392, -81.3839] },
    { id: "dr-phillips", name: "Dr. Phillips Center", area: "Downtown Orlando", address: "445 S Magnolia Ave, Orlando, FL 32801", point: [28.5373, -81.3761] },
    { id: "occc", name: "Orange County Convention Center", area: "West Concourse", address: "9800 International Dr, Orlando, FL 32819", point: [28.4247, -81.4695] },
    { id: "camping", name: "Camping World Stadium", area: "West Lakes", address: "1 Citrus Bowl Pl, Orlando, FL 32805", point: [28.5389, -81.4028] },
    { id: "interco", name: "Inter&Co Stadium", area: "Parramore", address: "655 W Church St, Orlando, FL 32805", point: [28.5409, -81.3898] },
  ] },
  { name: "Restaurants", places: [
    { id: "east-end", name: "East End Market", area: "Audubon Park", address: "3201 Corrine Dr, Orlando, FL 32803", point: [28.5683, -81.3438] },
    { id: "tango", name: "Café Tu Tu Tango", area: "International Drive", address: "8625 International Dr, Orlando, FL 32819", point: [28.44036, -81.46996] },
    { id: "polite-pig", name: "The Polite Pig", area: "Disney Springs", address: "1536 Buena Vista Dr, Orlando, FL 32830", point: [28.3706, -81.5159] },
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
