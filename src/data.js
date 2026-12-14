export const photos = {
  villa: '1613490493576-7fde63acd811', modern: '1600596542815-ffad4c1539a9', pool: '1512917774080-9991f1c4c750',
  house: '1600585154340-be6161a56a0c', tower: '1545324418-cc1a3fa10c00', flat: '1502672260266-1c1ef2d93688',
  living: '1600210492486-724fe5c67fb0', interior: '1600607687939-ce8a6c25118c', room: '1600566753190-17f0baa2a6c3',
  estate: '1564013799919-ab600027ffc6', facade: '1600047509807-ba8f99d2cdde', hall: '1600607687644-c7171b42498f',
  a1: '1494790108377-be9c29b29330', a2: '1507003211169-0a1dd7228f2d', a3: '1500648767791-00dcc994a43e'
}
const p = (id, title, type, city, price, beds, baths, area, gallery, text) => ({ id, title, type, city, price, beds, baths, area, gallery, text })
export const properties = [
  p('azure', 'Villa Azure', 'Villa', 'Marbella', 4850000, 5, 6, 7200, ['villa','living','interior','room'], 'A white-walled villa arranged around a long pool, with open living rooms facing the garden.'),
  p('skyline', 'The Skyline Penthouse', 'Penthouse', 'Dubai', 7900000, 4, 5, 6100, ['interior','tower','living','hall'], 'A high-floor residence with wide glazing, a private terrace and generous entertaining space.'),
  p('mayfair', 'Mayfair Residence', 'Apartment', 'London', 3200000, 3, 3, 2400, ['flat','hall','room','tower'], 'A calm, finely finished apartment close to parks, galleries and dining.'),
  p('crown', 'Crown Ridge Mansion', 'Mansion', 'Los Angeles', 14500000, 7, 9, 13800, ['pool','estate','living','interior'], 'A gated estate with formal reception rooms, guest quarters and resort-style grounds.'),
  p('cedar', 'Cedar House', 'Villa', 'Dubai', 2750000, 4, 4, 4900, ['modern','room','flat','living'], 'A contemporary family villa with clean lines, natural materials and shaded outdoor rooms.'),
  p('harbor', 'Harbour Light Apartment', 'Apartment', 'New York', 1950000, 2, 2, 1600, ['tower','flat','hall','room'], 'A bright city apartment with an open plan and concierge services.')
]
export const agents = [['a1','Sophia Laurent','Senior Advisor, Europe'], ['a2','James Whitmore','Director, North America'], ['a3','Karim Haddad','Advisor, Middle East']]
export const reviews = [
  ['They understood what we wanted and showed us only homes worth seeing.', 'Elena M.', 'Bought in Marbella'],
  ['Discreet, prepared and honest about pricing from the first meeting.', 'Daniel R.', 'Sold in London'],
  ['The whole purchase was handled smoothly while we were abroad.', 'Aisha K.', 'Bought in Dubai']
]
export const EMAIL = 'concierge@aurelia.example'
export const money = n => '$' + n.toLocaleString('en-US')
