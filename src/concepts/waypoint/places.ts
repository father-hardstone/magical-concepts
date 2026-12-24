export interface Place {
  id: string
  folder: string
  name: string
  city: string
  region: 'Europe' | 'Asia' | 'Middle East' | 'Americas'
  season: string
  summary: string
  plan: string[]
}

export const places: Place[] = [
  {
    id: 'miyajima', folder: '7-japan', name: 'Itsukushima Shrine', city: 'Miyajima, Japan', region: 'Asia',
    season: 'March to May, October to November',
    summary: 'A vermilion gate that seems to float when the tide comes in.',
    plan: ['Take the ferry over and see the gate at high tide', 'Walk to the gate at low tide', 'Ride the ropeway up Mount Misen'],
  },
  {
    id: 'agra', folder: '5-tajmahal', name: 'Taj Mahal', city: 'Agra, India', region: 'Asia',
    season: 'October to March',
    summary: 'White marble that changes colour with the light. Closed to visitors on Fridays.',
    plan: ['Arrive for sunrise at the Taj Mahal', 'Spend the afternoon at Agra Fort', 'Watch sunset from Mehtab Bagh, across the river'],
  },
  {
    id: 'bahawalpur', folder: '4-noormahal2', name: 'Noor Mahal', city: 'Bahawalpur, Pakistan', region: 'Asia',
    season: 'November to February',
    summary: 'A 19th-century palace of the Nawabs, at its best when lit after dark.',
    plan: ['Tour Noor Mahal in the late afternoon', 'Visit the Bahawalpur Museum', 'Take a day trip to Derawar Fort in the Cholistan desert'],
  },
  {
    id: 'beijing', folder: '8-greatwall', name: 'Great Wall', city: 'Near Beijing, China', region: 'Asia',
    season: 'April to May, September to October',
    summary: 'Watchtowers stepping along green ridges as far as you can see.',
    plan: ['Hike a restored stretch outside Beijing', 'Explore the Forbidden City', 'Wander the hutong lanes in the evening'],
  },
  {
    id: 'dubai', folder: '6-burjkhalifa', name: 'Burj Khalifa', city: 'Dubai, UAE', region: 'Middle East',
    season: 'November to March',
    summary: 'The 828-metre tower above the fountains of Downtown Dubai.',
    plan: ['Go up the tower near sunset', 'Cross Dubai Creek by abra and browse the souks', 'Head out to the dunes for an evening'],
  },
  {
    id: 'london', folder: '1-buckingham1', name: 'Buckingham Palace', city: 'London, England', region: 'Europe',
    season: 'May to September',
    summary: 'The royal residence at the end of The Mall. The State Rooms open in summer.',
    plan: ['See the palace and walk through St James’s Park', 'Visit Westminster and the South Bank', 'Spend a day at the British Museum'],
  },
  {
    id: 'paris', folder: '10-eiffel', name: 'Eiffel Tower', city: 'Paris, France', region: 'Europe',
    season: 'April to June, September to October',
    summary: 'Iron lattice over the Seine, sparkling on the hour after dark.',
    plan: ['Climb the tower in the morning', 'Spend an afternoon at the Louvre', 'Take an evening walk or cruise along the Seine'],
  },
  {
    id: 'newyork', folder: '9-liberty', name: 'Statue of Liberty', city: 'New York, USA', region: 'Americas',
    season: 'April to June, September to November',
    summary: 'The harbour’s best-known figure, with Lower Manhattan behind.',
    plan: ['Take the ferry to Liberty and Ellis Islands', 'Walk the High Line and Chelsea', 'Cross the Brooklyn Bridge at dusk'],
  },
]

export const photo = (place: Place, isNight: boolean) =>
  `/images/carousel/${place.folder}/${isNight ? 'night' : 'day'}.webp`
