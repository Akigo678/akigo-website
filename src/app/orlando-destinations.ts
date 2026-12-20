type DestinationLabel = {
  id: string;
  name: string;
  area: string;
  note?: string;
};

export type PinnedDestination = DestinationLabel & {
  address: string;
  point: readonly [number, number];
  rideAddress?: string;
  mapLink?: string;
};

type SearchDestination = DestinationLabel & { searchQuery: string };
export type Destination = PinnedDestination | SearchDestination;

export function isPinned(place: Destination): place is PinnedDestination {
  return "point" in place;
}

export function branchSearchUrl(place: SearchDestination) {
  const params = new URLSearchParams({ api: "1", query: place.searchQuery });
  return `https://www.google.com/maps/search/?${params}`;
}

// Pins show venues; use the address and any venue instructions for the actual drop-off.
export const destinations: ReadonlyArray<{ name: string; places: ReadonlyArray<Destination> }> = [
  { name: "Attractions", places: [
    { id: "universal", name: "Universal Studios Florida", area: "Universal Orlando Resort", address: "6000 Universal Blvd, Orlando, FL 32819", point: [28.4752, -81.467] },
    { id: "epic", name: "Universal Epic Universe", area: "Universal Orlando Resort", address: "1001 Epic Blvd, Orlando, FL 32819", point: [28.4422, -81.449] },
    { id: "magic-kingdom", name: "Magic Kingdom Park", area: "Walt Disney World • via the Transportation & Ticket Center", address: "1180 Seven Seas Dr, Orlando, FL 32830", point: [28.41861, -81.58111], note: "For rideshare, use the Transportation & Ticket Center. Take the monorail or ferry to the park." },
    { id: "animal-kingdom", name: "Disney’s Animal Kingdom Theme Park", area: "Walt Disney World", address: "2901 Osceola Pkwy, Lake Buena Vista, FL 32830", point: [28.35433, -81.59006], note: "Follow the park’s designated rideshare drop-off signs." },
    { id: "epcot", name: "EPCOT", area: "Walt Disney World", address: "200 Epcot Center Dr, Lake Buena Vista, FL 32830", point: [28.3764, -81.5493] },
    { id: "islands", name: "Universal Islands of Adventure", area: "Universal Orlando Resort", address: "6000 Universal Blvd, Orlando, FL 32819", point: [28.47109, -81.47157], note: "Follow the ride-app drop-off signs at the Universal Orlando parking garages." },
    { id: "icon-park", name: "ICON Park", area: "International Drive", address: "8375 International Dr, Orlando, FL 32819", point: [28.4432, -81.4693] },
    { id: "seaworld", name: "SeaWorld Orlando", area: "International Drive area", address: "7007 Sea World Dr, Orlando, FL 32821", point: [28.4114, -81.4618] },
    { id: "discovery-cove", name: "Discovery Cove", area: "International Drive area", address: "6000 Discovery Cove Way, Orlando, FL 32821", point: [28.40570, -81.46099] },
    { id: "aquatica", name: "Aquatica Orlando", area: "International Drive area", address: "5800 Water Play Way, Orlando, FL 32821", point: [28.41562, -81.45697] },
    { id: "lake-eola", name: "Lake Eola Park", area: "Downtown Orlando", address: "512 E Washington St, Orlando, FL 32801", point: [28.544, -81.3717] },
  ] },
  { name: "Transport", places: [
    { id: "mco", name: "Orlando International Airport (MCO)", area: "Orlando International Airport", address: "1 Jeff Fuqua Blvd, Orlando, FL 32827", point: [28.4312, -81.3081], note: "Choose the correct terminal and drop-off zone before booking." },
    { id: "brightline", name: "Brightline Orlando Station", area: "Near MCO Terminal C", address: "10705 Jeff Fuqua Blvd, Orlando, FL 32827", point: [28.4145, -81.3082] },
    { id: "sfb", name: "Orlando Sanford International Airport (SFB)", area: "Sanford", address: "1200 Red Cleveland Blvd, Sanford, FL 32773", point: [28.7751, -81.2432] },
    { id: "greyhound-orlando", name: "Orlando Greyhound Bus Station", area: "John Young Parkway", address: "555 N John Young Pkwy, Orlando, FL 32805", point: [28.54782, -81.41310] },
    { id: "orlando-amtrak", name: "Orlando Amtrak Train Station", area: "Orlando Health / Amtrak", address: "1400 Sligh Blvd, Orlando, FL 32806", point: [28.52589, -81.38164] },
    { id: "redcoach-orlando", name: "RedCoach Orlando Terminal", area: "McCoy Road", address: "1777 McCoy Rd, Orlando, FL 32809", point: [28.45130, -81.35893] },
    { id: "ttc", name: "Transportation & Ticket Center (TTC)", area: "Walt Disney World", address: "1180 Seven Seas Dr, Orlando, FL 32830", point: [28.40507, -81.57931], note: "For Magic Kingdom, transfer here to the monorail or ferry." },
    { id: "kissimmee-amtrak", name: "Kissimmee Amtrak Train Station", area: "Downtown Kissimmee", address: "111 E Dakin Ave, Kissimmee, FL 34741", point: [28.29348, -81.40569] },
    { id: "sanford-sunrail", name: "Sanford SunRail Station", area: "Sanford • not the Amtrak Auto Train station", address: "2720 W State Rd 46, Sanford, FL 32771", point: [28.81317, -81.29867] },
    { id: "magic-kingdom-monorail", name: "Magic Kingdom Monorail Station", area: "Walt Disney World • via the Transportation & Ticket Center", address: "1180 Seven Seas Dr, Orlando, FL 32830", point: [28.41591, -81.58216], note: "For rideshare, use the Transportation & Ticket Center. Take the monorail or ferry to the park." },
  ] },
  { name: "Hotels", places: [
    { id: "hyatt", name: "Hyatt Regency Orlando", area: "International Drive", address: "9801 International Dr, Orlando, FL 32819", point: [28.4273, -81.4672] },
    { id: "rosen", name: "Rosen Shingle Creek", area: "Universal Boulevard", address: "9939 Universal Blvd, Orlando, FL 32819", point: [28.4257, -81.4345] },
    { id: "pop-century", name: "Disney's Pop Century Resort", area: "Walt Disney World", address: "1050 Century Dr, Lake Buena Vista, FL 32830", point: [28.35119, -81.54429] },
    { id: "all-star-sports", name: "Disney's All-Star Sports Resort", area: "Walt Disney World", address: "1701 W Buena Vista Dr, Lake Buena Vista, FL 32830", point: [28.34372, -81.57535] },
    { id: "cabana", name: "Universal's Cabana Bay Beach Resort", area: "Universal Orlando Resort", address: "6550 Adventure Way, Orlando, FL 32819", point: [28.4657, -81.4731] },
    { id: "all-star-movies", name: "Disney's All-Star Movies Resort", area: "Walt Disney World", address: "1901 W Buena Vista Dr, Lake Buena Vista, FL 32830", point: [28.33598, -81.57215] },
    { id: "doubletree-theme-park", name: "DoubleTree by Hilton Orlando Theme Park Resort", area: "International Drive near SeaWorld", address: "10100 International Dr, Orlando, FL 32821", point: [28.41780, -81.46265] },
    { id: "doubletree-universal", name: "DoubleTree by Hilton Hotel at the Entrance to Universal Orlando", area: "Major Boulevard", address: "5780 Major Blvd, Orlando, FL 32819", point: [28.47899, -81.46405] },
    { id: "all-star-music", name: "Disney's All-Star Music Resort", area: "Walt Disney World", address: "1801 W Buena Vista Dr, Lake Buena Vista, FL 32830", point: [28.33942, -81.57460] },
    { id: "caribe", name: "Caribe Royale Orlando", area: "World Center Drive", address: "8101 World Center Dr, Orlando, FL 32821", point: [28.35965, -81.49346] },
  ] },
  { name: "Entertainment", places: [
    { id: "occc-north", name: "Orange County Convention Center - North Concourse", area: "Universal Boulevard entrance", address: "9400 Universal Blvd, Orlando, FL 32819", point: [28.42882, -81.46198], mapLink: "https://goo.gl/maps/7doqASQ9Evn", note: "Check which concourse your event uses." },
    { id: "kia", name: "Kia Center", area: "Downtown Orlando", address: "400 W Church St, Orlando, FL 32801", point: [28.5392, -81.3839] },
    { id: "occc-south", name: "Orange County Convention Center-South Building", area: "International Drive entrance", address: "9899 International Dr, Orlando, FL 32819", point: [28.42718, -81.46392], mapLink: "https://goo.gl/maps/9gajV2Nf9cv", note: "The map shows the North/South Building. Follow your event’s South Concourse signs." },
    { id: "regal-pointe", name: "Regal Cinemas", area: "Regal Pointe Orlando • International Drive", address: "9101 International Dr, Ste 2100, Orlando, FL 32819", rideAddress: "9101 International Dr, Orlando, FL 32819", point: [28.43239, -81.46960] },
    { id: "dr-phillips", name: "Dr. Phillips Center for the Performing Arts", area: "Downtown Orlando", address: "445 S Magnolia Ave, Orlando, FL 32801", point: [28.5373, -81.3761] },
    { id: "swan-convention", name: "Convention Center at Walt Disney World Swan and Dolphin", area: "Dolphin convention entrance", address: "1500 Epcot Resorts Blvd, Lake Buena Vista, FL 32830", point: [28.36894, -81.56063], note: "Check your event instructions: the Swan and Dolphin have separate entrances." },
    { id: "medieval-times", name: "Medieval Times Dinner & Tournament", area: "Kissimmee", address: "4510 W Vine St, Kissimmee, FL 34746", point: [28.30438, -81.46257] },
    { id: "fun-spot-orlando", name: "Fun Spot America Theme Parks", area: "Fun Spot Way • Orlando", address: "5700 Fun Spot Way, Orlando, FL 32819", point: [28.46523, -81.45566] },
    { id: "cinemark-orlando", name: "Cinemark Orlando and XD", area: "International Drive", address: "5150 International Dr, Orlando, FL 32819", point: [28.47009, -81.44623] },
    { id: "shingle-creek-golf", name: "Shingle Creek Golf Club", area: "Rosen Shingle Creek", address: "9939 Universal Blvd, Orlando, FL 32819", point: [28.42695, -81.43465] },
  ] },
  { name: "Restaurants", places: [
    { id: "walmart", name: "Walmart Supercenter", area: "Choose a location", searchQuery: "Walmart Supercenter near Orlando, FL" },
    { id: "cheesecake", name: "The Cheesecake Factory", area: "Choose a location", searchQuery: "The Cheesecake Factory near Orlando, FL" },
    { id: "millers", name: "Miller's Ale House", area: "Choose a location", searchQuery: "Miller's Ale House near Orlando, FL" },
    { id: "buffalo-wild-wings", name: "Buffalo Wild Wings", area: "Choose a location", searchQuery: "Buffalo Wild Wings near Orlando, FL" },
    { id: "hideaway", name: "The Hideaway Bar", area: "Ivanhoe Village", address: "523 Virginia Dr, Orlando, FL 32803", point: [28.56389, -81.37107] },
    { id: "dave-and-busters", name: "Dave and Buster's", area: "International Drive", address: "8986 International Dr, Orlando, FL 32819", point: [28.43599, -81.47291] },
    { id: "city-works", name: "City Works Eatery & Pour House", area: "Disney Springs", address: "1486 E Buena Vista Dr, Lake Buena Vista, FL 32830", point: [28.37038, -81.52211] },
    { id: "golden-corral", name: "Golden Corral", area: "Choose a location", searchQuery: "Golden Corral near Orlando, FL" },
    { id: "cheers", name: "Cheers", area: "Choose a location", searchQuery: "Cheers Sports Bar near Orlando, FL", note: "Check that the location is open before using it as a drop-off." },
    { id: "tango", name: "Café Tu Tu Tango", area: "International Drive", address: "8625 International Dr, Orlando, FL 32819", point: [28.44036, -81.46996] },
  ] },
];

export function mapUrls([lat, lng]: PinnedDestination["point"]) {
  const bbox = [lng - .015, lat - .01, lng + .015, lat + .01].map(v => v.toFixed(5)).join(",");
  const params = new URLSearchParams({ bbox, layer: "mapnik", marker: `${lat},${lng}` });
  const map = new URLSearchParams({ mlat: String(lat), mlon: String(lng) });
  return {
    embedded: `https://www.openstreetmap.org/export/embed.html?${params}`,
    open: `https://www.openstreetmap.org/?${map}#map=15/${lat}/${lng}`,
  };
}

// Keep the venue label in the explorer, not in the address sent to the quote planner.
export function plannerStreetAddress(place: PinnedDestination) {
  return place.rideAddress ?? place.address;
}

export function prefillOrlandoDropoff(place: Destination, doc: Document) {
  if (!isPinned(place)) return false;
  const planner = doc.querySelector("#ride-planner akigo-ride-planner, akigo-ride-planner#ride-planner");
  const controls = planner?.shadowRoot;
  const field = controls?.querySelector<HTMLInputElement>('input[name="dropoff"]');
  if (!planner || !field || field.disabled || field.readOnly) return false;

  // Trigger the planner's normal input handling without submitting an estimate or ride.
  field.value = plannerStreetAddress(place);
  field.dispatchEvent(new Event("input", { bubbles: true }));
  planner.scrollIntoView({ block: "center" });
  const pickup = controls?.querySelector<HTMLInputElement>('input[name="pickup"]');
  const focus = pickup && !pickup.value.trim() && !pickup.disabled ? pickup : field;
  focus.focus({ preventScroll: true });
  return true;
}
