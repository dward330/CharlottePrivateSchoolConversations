# Cannon School — Transportation & Carpool — Place Locations

**Provenance.** Looked up by Claude on **2026-12-25** while planning the service-area map (plan
`servicemap`). **The school publishes the names. The positions are ours.** Cannon's pages name the
towns and neighborhoods its buses reach (see the *Official Site Research* record, C1 and C4). They
give no address, stop or map position for any of them. Every position below comes from a public
government dataset, or from OpenStreetMap where no government layer has the neighborhood whole.
None was estimated. No place below is a bus stop.

## Sources

All read 2026-12-25.

| ID | Source | URL |
|---|---|---|
| L1 | U.S. Geological Survey, Geographic Names Information System (GNIS): one record per town, first coordinate on the record | https://edits.nationalmap.gov/apps/gaz-domestic/public/summary/ + the ID below |
| L2 | Mecklenburg County GIS, Subdivisions layer | https://meckgis.mecklenburgcountync.gov/server/rest/services/Subdivisions/MapServer/0 |
| L3 | Iredell County GIS, Parcels layer (`SD_Name` is the subdivision) | https://maps.iredellcountync.gov/server/rest/services/Planning/Development_Activity_Countywide/MapServer/1 |
| L4 | Cabarrus County GIS, Addresses layer | https://location.cabarruscounty.us/arcgisservices/rest/services/opendata/MapServer/42 |
| L5 | OpenStreetMap, way 845811225 "Highland Creek" (© OpenStreetMap contributors, ODbL) | https://www.openstreetmap.org/way/845811225 |

## Campus

| Name | Latitude | Longitude | What the point is | Source |
|---|---|---|---|---|
| Cannon School | 35.40462 | -80.67201 | the address point for 5801 Poplar Tent Rd, Concord NC 28027, which the county labels "CANNON SCHOOL" | L4 |

## Places

Distance and bearing are computed from the campus point (great circle; bearing clockwise from north).

| Name as the school writes it | Latitude | Longitude | What the point is | Source record | Miles | Bearing |
|---|---|---|---|---|---|---|
| Birkdale | 35.43604 | -80.88613 | neighborhood center | L2, `BIRKDALE` (877 units, Huntersville) | 12.2 | 280° |
| Charlotte | 35.22709 | -80.84313 | town center | L1, 1019610 | 15.6 | 218° |
| Concord East/West | 35.40875 | -80.57951 | town center of Concord | L1, 983424 | 5.2 | 87° |
| Davidson | 35.49930 | -80.84868 | town center | L1, 1019914 | 11.9 | 303° |
| Harrisburg | 35.32375 | -80.65590 | town center | L1, 1020631 | 5.7 | 171° |
| Highland Creek | 35.38551 | -80.75749 | neighborhood center | L5 | 5.0 | 255° |
| Huntersville | 35.41069 | -80.84285 | town center | L1, 987260 | 9.6 | 273° |
| Mooresville | 35.58486 | -80.81007 | town center | L1, 990209 | 14.7 | 328° |
| North Stone | 35.43081 | -80.82400 | neighborhood center | L2, `NORTHSTONE` (999 units) | 8.7 | 282° |
| The Peninsula | 35.46956 | -80.92015 | neighborhood center | L2, `THE PENINSULA` (764 units) | 14.7 | 288° |
| The Point | 35.53233 | -80.92345 | neighborhood center | L3, 1,030 parcels whose subdivision begins `THE POINT` | 16.7 | 302° |
| River Run | 35.46640 | -80.79618 | neighborhood center | L2, `RIVER RUN` (893 units) | 8.2 | 301° |
| Salisbury | 35.67097 | -80.47423 | town center | L1, 994186 | 21.5 | 31° |
| Skybrook | 35.40746 | -80.76784 | neighborhood center | L2, `SKYBROOK` (564 units) | 5.4 | 272° |

## Names that need care

- **"Concord East/West"** (C1) is one entry and not one location. The school names plain "Concord" in
  two other places: its FAQ (C4) and its route map image (C2), which puts Concord east of campus. The
  campus itself has a Concord address. No source says where "East" and "West" are.
- **Birkdale** is also the name of a 22-parcel subdivision in eastern Cabarrus County, about 12 miles
  east of campus. The Huntersville one has 877 units, and the FAQ names Huntersville as a pick-up area
  and names nowhere in eastern Cabarrus County.
- **The Point**: Iredell County records one, on Lake Norman near Mooresville. Cabarrus County has "The
  Point @ St Andrews" and "The Pointe at Riverwalk", both under longer names. The FAQ lists The Point first,
  followed by The Peninsula and River Run, which are also toward Lake Norman. Mecklenburg County also has "THE
  POINTE" (340 units), spelled differently and about 21 miles southwest of campus.
- **River Run** and **Highland Creek** are on the school's own route map image (C2), in the same
  direction from campus as here. The image is a drawing, not to scale, so it is not a source of positions.
  Iredell County also has a "RIVER RUN II" (57 parcels), about 37 miles north-northwest of campus and far past every place
  the school names.
- **North Stone** is written "NorthStone" by the county and OpenStreetMap.
- The FAQ (C4) also names **Cornelius** and **University City** as pick-up areas. The Transportation
  page's list (C1) has neither, and the card follows C1 for areas.

## Method

- **Towns** use the USGS point, which marks the town center. The Census Bureau's internal point (TIGERweb,
  current vintage) was read as a cross-check. It is the middle of the city limits, 1.0 to 3.4 miles from the
  USGS point here. In Davidson it lands 2.0 miles from the town center, toward River Run.
- **Neighborhoods** use the area-weighted center of the named outline, computed from the layer's own
  coordinates in WGS 84 and rounded to five decimals.
- **The Point** covers both halves of the neighborhood as the county records it: 589 parcels under
  `THE POINT`, 438 beside them under `THE POINT ON NORMAN`, and 3 under close spellings. It is the center of those
  1,030 parcels, which leave out streets and part of the golf course. (The first download that day missed four parcels,
  one of them 37 acres of the golf course. The full set moved the center 0.01 mile.) It is 0.1 mile from the middle of the golf course and 0.3 mile from the center of the
  county's three "The Pointe" appraisal areas.
- **Highland Creek** crosses the Mecklenburg and Cabarrus county line, and Mecklenburg's layer splits it into 44
  named villages. The center of both counties' pieces together is 0.2 mile from the OpenStreetMap center.
- **Skybrook** crosses the same line. The county outline and OpenStreetMap's have the same extent.
- **Campus:** the Census geocoder's street-range estimate for the address is 0.3 mile away on Poplar Tent
  Road, so the county's own address point is used. OpenStreetMap's school outline is centered 0.04 mile from it.
