# Station geometry and visual piece ownership

## Reference and composition

The reference places a silver octagonal command hub at the middle of a broad, open horizontal truss. Two mirror-image solar banks flank the station. A cylindrical habitat sits over the left arm, a laboratory with a glazed observatory and radiator sits over the right arm, and an orange-and-white parabolic dish rises above the hub. A narrow transfer tube leads down to a nose-up shuttle. The smaller service propulsion assembly occupies the lower right, leaving the lower-left area open. Blue glazing and deep-blue solar cells contrast with the pale metal; golden fittings and warm/cyan conduits separate interfaces and routes. The main view is front-on, with shallow bevels giving depth. Use that arrangement and proportion to create original native SVG artwork.

| Coordinate contract | Value |
| --- | --- |
| Global `viewBox` | `0 0 1600 900` on every piece and the composition canvas |
| Axes | SVG x increases right, y increases down. Main symmetry axis x=800. The structural centerline is y=432. |
| Main focal point | Hub window centered at (800,424). Mast, dock and shuttle share x=800. |
| Normal joins | Register mating origins within 2 units on each axis. Allow 4–8 units of hidden overlap across a declared seam, with stroke width counted in each piece’s visual bounds. Any deliberate exception belongs in the plan. |
| Layering | Use the manifest’s increasing integer layers, from back to front. Rear braces, wings and secondary supports sit below enclosing bodies. Windows and mechanical fittings sit above the relevant seat; utility clips and terminal boots sit above conduits. |
| Background | The application shell owns the dark navy ground and any restrained stars below the first piece. Piece files keep all exterior space transparent. |

Each visual Task owns exactly `src/pieces/<id>.svg` and produces it on local branch `task/<id>`. The planned Feature candidate branch is `feature/<feature-id>`. The [Live Viewer manifest](../orbital-station-puzzle.json) lists the exact paths, branches and layers. Treat a piece with multiple mirrored or functionally inseparable instances as one asset. Render real pieces in layer order using their complete native SVG roots at the same origin and scale. Local transformations within an SVG must preserve the common coordinates at its interfaces.

## Common visual treatment

- Use local presentation attributes. A piece is standalone UTF-8 native SVG using `xmlns="http://www.w3.org/2000/svg"`, the shared `viewBox` and transparent bounds. Keep it within 256 KiB for the current Viewer file-size contract. Use piece-ID-prefixed definitions and local references for any gradients, masks or clips. Keep the approved reference PNG, stylesheets, links, scripts, fonts and remote resources outside the art.
- Use approximately 3 units for silhouette strokes, 2 for mechanical seams and 1.25 for panel details or grid lines. Match exposed contour styles at each seam. Glow and gradients are optional and local; readable shapes carry the composition.
- Surface palette: navy ground `#07122D`, shadow outline `#17263A`, pale hull `#E5EAF0`, metal midtone `#ADB9C6`, metal shadow `#69778B`, local highlight `#F9FCFF`, fitting gold `#FFC84A`, orange accent `#FF8D32`, glazing cyan `#2AB9DF`, glazing depth `#096384`, deep cell blue `#113B78`, cell grid `#448BD4`, power `#FF963B` and data `#54D7F5`.
- Pair warm/cool route color with separate route placement and distinct socket details so routes are distinguishable without color alone. Maintain the separate gold fitting and window hierarchies. Keep detail widths large enough to retain important silhouettes in a fitted mobile view.

## Envelopes

Bounds are composition allocations in SVG units. Keep painted strokes within them except at the specific declared mate points or shared overlaps.

| Subsystem | Nominal envelope and proportions |
| --- | --- |
| Command hub | Main hull x=660–940, y=288–560. Octagonal vertices in clockwise order `(748,288) (852,288) (940,374) (940,474) (852,560) (748,560) (660,474) (660,374)`. Outer lateral flanges x=642–958. Iris radius 48. Reserve the central radius 54 around (800,424) and six outer glazing fields between the central iris and bevel. |
| Structural truss | Left run x=156–654, right run x=946–1444. Upper rail y=402–414, lower rail y=450–462. Stanchions reach y=350–352. Preserve transparent bays and mirrored modular joints around x=286/557 and x=1043/1314. |
| Solar arrays | Mast axes x=128 and x=1472. Left panel columns x=16–110 and 145–236. Right columns x=1364–1455 and 1490–1584. Upper banks y=80–364, lower banks y=496–780. Typical panel-to-mast pivots near y=112/243/338 and y=520/642/756. |
| Habitat module | Cabin x=268–624, y=222–350. Top fittings in x=300–590, with clear space below y=175. The crew elbow runs to x≈684 and dips to y=350. The porthole row and crew hatch occupy separate facade bands. |
| Science laboratory | Cabin x=968–1228, y=216–352. Dome x=1074–1194 from y=175. Instrument bay near x=1073–1193, y=249–329. Right radiator x=1238–1334, y=207–356. The crew elbow reaches x≈916. |
| Communication system | Mast body x=770–830, y=108–291. Central bowl and tripod x=706–894, y=16–113. Secondary forms x=708–890, y=130–236. |
| Docking system | Main tunnel x=776–824, y=581–684. Upper collar y=557–592 and lower collar y=673–706. Keep the mechanism in front of glazing. |
| Space shuttle | Fuselage x=746–854, y=700–856; wing envelope x=668–932, y=758–846; paired exhausts end at y≤884. The slim nose meets the lower docking collar. |
| Propulsion module | Chassis x=948–1234, y=551–714. Rack x=1062–1197, y=580–688. Service adapter moves from the hub service socket down and right toward (950,622). Main bells project to x≤1308, auxiliary pods project top/right and bottom/right. |
| Utility network | Main routes skirt the truss below the rails. Power normally uses y=464–480, data y=482–502. Redirect locally through the declared equipment takeoffs and keep the open docking axis clear. |

## Interfaces

A datum is a shared drawing coordinate in the main view. The piece at the front of a join owns visible trim. Published interfaces let independent pieces start immediately. A producing Task's final outline is required where the downstream component fits bespoke shoulders, recesses, or bends.

| Interface | Datum and allowed overlap | Geometry handoff and trim owner |
| --- | --- | --- |
| Hub to truss | (660,432), (940,432). Overlap at the horizontal port centerline only. | `hub-connectors` publishes the shoulder sections. `truss-joints` fits to them; the command socket trim remains in front. |
| Truss to solar banks | (156,432), (1444,432). Telescope the outer rail fittings into the array housings. | `truss-joints` publishes both outer faces; `solar-joints` owns the front couplings and also mates with mast lands and frame ears. |
| Truss to overhead modules | Habitat x=358/533 from y=402 to y=350. Laboratory x=1038/1184 from y=402 to y=352. | `truss-mounts` owns risers and caps. Each hull owns the sole above the cap. The fixed horizontal rail seat and sole datums establish this join. |
| Habitat to hub | (624,286) to (684,350). Short curved transfer elbow with a sleeve overlapping the hub mate. | `habitat-equipment` fits the cabin end and finished command elbow socket. `hub-connectors` owns the foreground socket. |
| Laboratory to hub | (968,286) to (916,350). Mirror the short crew link in orientation while matching the narrower lab body. | `laboratory-hull` fits the finished command elbow socket. `hub-connectors` owns the foreground socket. |
| Lab to radiator | (1228,230) and (1228,340), with exchange lines feeding the right-side radiator. | `laboratory-hull` owns the port seats and `laboratory-radiator` the local leads and outside seals. Both use the fixed seat coordinates. |
| Hub to communications mast | (800,288), with dish heel at (800,108). | `communication-mast` owns the tower and lower flange. `hub-connectors` owns the hub trim. Dish and mast share the fixed heel. Secondary arms fit the mast’s published bracket angles. |
| Hub to dock to shuttle | (800,560) and (800,704). Mate around the x=800 axis with underlapping tunnel and nose. | `docking-collars` fits the completed command socket and tunnel caps. `shuttle-fuselage` connects to the fixed lower collar window and upper nose seam. |
| Hub to service propulsion | (902,512) near the lower-right hub bevel; transition to the service chassis near (950,622). | `hub-connectors` publishes the service socket. `propulsion-chassis` fits the elbow from the socket to the chassis body; own its front end trim. |
| Propulsion chassis to nozzles | (1234,606), (1234,661) for main bells; (1208,559) and (1208,709) for pod support feet. | The chassis owns fixed mounting lands and nozzles/thrusters own the mating ring or support arm. Tanks fit rack seats published by `propulsion-chassis`. |
| Utility terminations | Array takeoffs (156,456) and (1444,456). At the hub use (676,474)/(924,474) for power and (681,488)/(919,488) for data. Habitat (449,350)/(465,350); laboratory (1136,352)/(1152,352); service (1070,568)/(1082,568), power/data respectively. | Route owners publish widths, bends and final approach tangents. `utility-connectors` owns the boots and endpoint trim, `utility-mounts` owns clips and local overpasses. Use adjacent paired seats where both networks terminate at a module. |

## Visual Tasks

All Tasks in this inventory belong directly to their Feature’s implementation Stage. Each outcome is independently addressable and delegable. Native blocking dependencies are reserved for the explicit producer outputs below. An agent starting from published geometry uses it for layout even if the corresponding neighboring asset is absent.

### Command hub

An octagonal hub centered at (800,424) carries six blue observation lights and a central radial window. The four cardinal ports meet their neighbors without gaps, the upper elbows and service adapter have visible sockets, and the equipment details preserve the window silhouette.

| Task / output ID | Responsibility and fit check | Layer | Needs actual output from |
| --- | --- | ---: | --- |
| `hub-hull` | Octagonal pressure-shell silhouette, bevels and recessed facade seats. Use the eight specified outer vertices and center (800,424). Keep the four seam faces clear, reserve the central iris and six glazing fields, and publish the finished recessed edges and available trim surfaces. | 150 | Published geometry |
| `hub-glazing` | Six blue observation lights and one radial center window with local bevels. Align the radial center at (800,424) with outer radius 48. Fit all six panes inside the actual facade recesses and keep their highlights and frames inside the hull silhouette. | 270 | `hub-hull` |
| `hub-connectors` | Left and right truss sockets, top mast seat, bottom docking seat, upper elbow sockets and lower-right service socket. Respect the (660,432), (940,432), (800,288), (800,560), (684,350), (916,350) and (902,512) datums. Publish the exact mating shoulder profiles for the trim that overlaps each port. | 170 | Published geometry |
| `hub-details` | Vent grilles, access plates and seam details on the reserved mural surfaces. Use the completed opaque bevel and panel fields, leave six glazed zones and the iris unobscured, and keep the connection seams visually legible. | 280 | `hub-hull` |

### Structural truss

Paired rails, open triangular bays, modular joints and four stanchions read as a continuous y=432 backbone, with the sockets and footings meeting at their registered datums.

| Task / output ID | Responsibility and fit check | Layer | Needs actual output from |
| --- | --- | ---: | --- |
| `truss-rails` | Left and right upper and lower rails, including end lands. Span x=156–654 and x=946–1444 with upper rails y=402–414 and lower rails y=450–462. Keep bay openings transparent and publish the inner faces and modular bay breakpoints. | 60 | Published geometry |
| `truss-braces` | Alternating diagonal and vertical members in the open rail bays. Use the actual rail inner shoulders and bay breakpoints. Brace ends seat behind the rails without escaping the truss perimeter; transparent bays remain legible. | 10 | `truss-rails` |
| `truss-joints` | Inboard hub couplers, outboard array-end shoulders and modular joint clamps. Center horizontal mating profiles at y=432. Match the two hub shoulders at x=660 and x=940 and publish the assembled array-end profiles at x=156 and x=1444. | 160 | `hub-connectors` |
| `truss-mounts` | Four visible feet and risers from the rails to habitat and laboratory. Use habitat mount centers x=358 and 533, laboratory centers x=1038 and 1184. Seat the lower feet at y=402 and upper caps at the y=350/352 module soles. | 70 | Published geometry |

### Solar arrays

Eight visible deep-blue grid panels with golden borders surround two masts at x=128 and x=1472. The centers remain open at y=432 for truss attachment; assembly is mirrored about x=800.

| Task / output ID | Responsibility and fit check | Layer | Needs actual output from |
| --- | --- | ---: | --- |
| `solar-masts` | Paired segmented vertical mast members with central support housings. Locate the axes at x=128 and x=1472 over y=96–758. Leave the eight panel bays clear and publish the final housing plus attachment-land outlines. | 50 | Published geometry |
| `solar-frames` | Eight framed panel apertures and short mechanical ears for the paired array banks. Fit each aperture in the published solar bays, mirror the bank geometry about x=800 and publish each aperture inset and hinge-ear profile. | 180 | Published geometry |
| `solar-cells` | Eight coherent, fine-lined deep-blue photovoltaic surfaces. Fill each actual frame aperture with a consistent grid clipped within its finished rim. Preserve the central gap, gold edges and the separation between panels. | 190 | `solar-frames` |
| `solar-joints` | Mast articulation hinges, arms and the two array-to-truss mating collars. Fit the actual mast lands, frame ears and truss shoulders at the declared datums. Keep panel interiors clear and mount collars centered on y=432. | 200 | `solar-masts`, `solar-frames`, `truss-joints` |

### Habitat module

The cylindrical body with rounded ends reads above the left truss, four blue portholes and one personnel hatch stay clear, and both feet, the crew elbow and utility port visibly join.

| Task / output ID | Responsibility and fit check | Layer | Needs actual output from |
| --- | --- | ---: | --- |
| `habitat-hull` | Cylindrical cabin hull and rounded caps with light-metal panel divisions. Keep the body in x=268–624 and y=222–350 and reserve the crew elbow at (624,286), the two sole plates and the hatch recess. | 90 | Published geometry |
| `habitat-portholes` | Four self-contained brass and cyan portholes, each with a visible bezel. Center the portholes at x=354,390,426,462, y=285, with radius at most 14. Keep the row even and clear of the hatch recess and shell panel accents. | 210 | Published geometry |
| `habitat-hatch` | Distinct round-corner crew hatch, pressure seal and wheel. Fit the completed hull recess inside x=503–564, y=254–337 and keep the pressure wheel and border visible without crossing the reserved porthole row. | 220 | `habitat-hull` |
| `habitat-equipment` | Roof fittings, external service plates and the left crew-transfer elbow. Fit equipment to the completed cabin roof and shell. Join (624,286) to the finished command socket near (684,350); keep feet and utility takeoff accessible. | 230 | `habitat-hull`, `hub-connectors` |

### Science laboratory

A compact rectangular laboratory with a cyan dome and a broad equipment window sits above the right truss. Its radiator, feet, crew elbow and utility connections read at all target viewport scales.

| Task / output ID | Responsibility and fit check | Layer | Needs actual output from |
| --- | --- | ---: | --- |
| `laboratory-hull` | Laboratory body with viewport recess, dome footing and right-side crew-transfer elbow. Keep the cabin in x=968–1228, y=216–352. Publish glazing recess limits and radiator ports and mate the elbow from (968,286) to the command socket near (916,350). | 100 | `hub-connectors` |
| `laboratory-glazing` | Segmented observatory dome above the cabin and its large blue viewing aperture. Seat the dome within x=1074–1194, y=175–218 and fit the completed rectangular window inset. Publish the clear interior shape for equipment placement. | 240 | `laboratory-hull` |
| `laboratory-instruments` | Instrument silhouette and small apparatus visible inside the laboratory viewing aperture. Use the completed clear glazing field. Keep instruments in x=1086–1180, y=259–316 and preserve window tint, outer frame and separation between objects. | 250 | `laboratory-glazing` |
| `laboratory-radiator` | A finned thermal radiator and local exchange loops at the right side. Keep fins within x=1238–1334, y=207–356 and mate loops at (1228,230) and (1228,340). Retain visible gaps between fin banks and clearance from the outer solar panels. | 260 | Published geometry |

### Communication system

The mast rises on the top hub seat, with a prominent orange-and-white parabolic dish facing forward and distinct secondary antennas clear of the dish rim.

| Task / output ID | Responsibility and fit check | Layer | Needs actual output from |
| --- | --- | ---: | --- |
| `communication-mast` | Central lattice mast, base flange and shoulder support for the smaller antennas. Use x=770–830, y=108–291. Meet the top hub seam at (800,288) and the dish datum at (800,108), and publish secondary bracket angles. | 110 | Published geometry |
| `communication-dish` | Wide concave parabolic bowl, warm reflector and feed tripod. Keep the silhouette within x=706–894, y=16–113 and align the y=108 heel to x=800. The support and rim leave a clear separation above the secondary antennas. | 120 | Published geometry |
| `communication-antennas` | Small lateral antenna assemblies and their horizontal or angled arms. Seat to the actual mast shoulder brackets near (779,188) and (821,174). Preserve a compact span inside x=708–890, y=130–236 and keep the dish unobscured. | 40 | `communication-mast` |

### Docking system

The centered dock traverses y=560–706 with intentional cuff overlaps, a visible transfer chamber and a lower collar touching the shuttle nose.

| Task / output ID | Responsibility and fit check | Layer | Needs actual output from |
| --- | --- | ---: | --- |
| `docking-tunnel` | Narrow vertical transfer chamber with a transparent-looking cyan body and distinct inner field. Keep the tunnel in x=776–824, y=581–684 on the x=800 axis. Publish the cap profiles and internal mechanism bay limits, with open seam overlap for both collars. | 130 | Published geometry |
| `docking-collars` | Upper and lower collars and mechanical transition rings that cap the chamber. Match the actual command socket and tunnel cap geometry at the published x=800 seam. Meet the standardized shuttle-nose seat at (800,704) without a gap. | 300 | `hub-connectors`, `docking-tunnel` |
| `docking-mechanism` | Front-facing latch, alignment arms and structural locks on the transfer chamber. Keep fitting points within the completed tunnel mechanism bays and the latch legible near (800,635). Preserve at least one clear vertical glazing strip on either side. | 290 | `docking-tunnel` |

### Space shuttle

The shuttle nose meets the docking collar, both wings project symmetrically, and the cockpit and engines remain distinguishable without losing the fuselage silhouette.

| Task / output ID | Responsibility and fit check | Layer | Needs actual output from |
| --- | --- | ---: | --- |
| `shuttle-fuselage` | Central nose-up transport body with pale panels and an engine mount fairing. Use x=746–854, y=700–856 and the (800,704) dock datum. Reserve the cockpit recess and expose the mirrored engine mount centerlines at x=778 and 822. | 140 | Published geometry |
| `shuttle-cockpit` | Blue cockpit apertures, frames and controlled highlights. Fit the completed cockpit recess around x=800 near y=728. Keep mullions inside the recess and do not overlap the nose coupling seam. | 310 | `shuttle-fuselage` |
| `shuttle-wings` | Mirrored wing surfaces, panel work and orange edge accents. Keep the envelope in x=668–932, y=758–846. Each root extends behind the central fuselage at x=757 or x=843 for hidden overlap. | 20 | Published geometry |
| `shuttle-engines` | Paired exhaust assemblies with dark interiors and warm rims. Align exhausts at x=778 and 822 with top interfaces at y=842, bottom no lower than y=884, and leave the two nozzle mouths separate and visible. | 320 | Published geometry |

### Propulsion module

The bent service neck connects the hub to a compact chassis below/right. Two strapped tanks fit the open rack, two main bells point right and upper/lower auxiliary pods remain readable.

| Task / output ID | Responsibility and fit check | Layer | Needs actual output from |
| --- | --- | ---: | --- |
| `propulsion-chassis` | Service adapter elbow and equipment chassis with an open, dimensioned tank rack. Mate the elbow to the finished hub socket around (902,512), then sweep down to the chassis from near (950,622). Keep the chassis near x=948–1234, y=551–714 and publish rack seat profiles. | 80 | `hub-connectors` |
| `propulsion-tanks` | Two horizontal pressure vessels with straps and retention bands. Fit both tanks within the finished chassis rack nominally x=1062–1197 and y=580–688. Keep separate vessel silhouettes and align straps with the rack seats. | 330 | `propulsion-chassis` |
| `propulsion-nozzles` | Pair of right-facing flared exhaust bells with mounted necks. Seat to (1234,606) and (1234,661), project no farther than x=1308, leave the two bells separate and retain a short matching flange at each joint. | 340 | Published geometry |
| `propulsion-thrusters` | Upper and lower maneuvering pods and their angled supports. Attach at (1208,559) and (1208,709) and keep the right-facing pods around (1248,526) and (1248,736). Maintain clearance from both primary nozzle envelopes. | 30 | Published geometry |

### Utility network

Warm power and cyan data remain distinct below the rails, converge at purposeful socket fittings, and use clips at actual mounting positions while preserving all glazing and structural openings.

| Task / output ID | Responsibility and fit check | Layer | Needs actual output from |
| --- | --- | ---: | --- |
| `utility-power` | Warm power conduits and branches connecting outer arrays, hub, habitat, laboratory and service module. Use the power lane y=464–480 and fixed port approaches. Continue the right-side feed down to (1070,568), and publish final bends and socket approaches for clips and boots. | 350 | Published geometry |
| `utility-data` | Cyan data conduit network with separate hub, habitation, laboratory and service takeoffs. Use the data lane y=482–502 with the declared separation at shared approaches. Outline paired terminations and provide the final path tangents for clip and connector alignment. | 360 | Published geometry |
| `utility-connectors` | Mechanical boots and junction plates at visible power and data conduit ends. Fit the measured terminal widths and tangents from both saved conduit SVGs. Match the declared module ports, preserving the visual distinction between power and data. | 380 | `utility-power`, `utility-data` |
| `utility-mounts` | Saddles, floating clips and short bridges that retain both visible networks at the structure. Center clips on actual straight portions of both conduits, show intentional overpasses only at crossing points and keep neighboring rail openings and the docking axis clear. | 370 | `utility-power`, `utility-data` |

## Parallel handoffs

- Start from the approved drawing contract. `hub-hull`, `hub-connectors`, `truss-rails`, `truss-mounts`, `solar-masts`, `solar-frames`, `habitat-hull`, `habitat-portholes`, `laboratory-radiator`, `communication-mast`, `communication-dish`, `docking-tunnel`, `shuttle-fuselage`, `shuttle-wings`, `shuttle-engines`, `propulsion-nozzles`, `propulsion-thrusters`, `utility-power`, `utility-data`.
- First downstream Tasks. `hub-glazing`, `hub-details`, `truss-braces`, `truss-joints`, `solar-cells`, `habitat-hatch`, `habitat-equipment`, `laboratory-hull`, `communication-antennas`, `docking-collars`, `docking-mechanism`, `shuttle-cockpit`, `propulsion-chassis`, `utility-connectors`, `utility-mounts`.
- Dependency depth 2. `solar-joints`, `laboratory-glazing`, `propulsion-tanks`.
- Dependency depth 3. `laboratory-instruments`.

Use dependency depth to identify delegation opportunities. Release each Task as soon as its own prerequisites have reached their candidates and the local handoffs are available. Review each Feature on its candidate using the published interface registry, then validate both sides of each connection in the assembled Epic candidate.

For a geometric handoff, record the producer commit and exact outline, tangent or fitting dimensions in the corresponding issues. The consumer may inspect that SVG even across Feature branches without copying it into its own deliverables. Give each Task a single visual write path, and keep producing worktrees registered until the assembled asset is visible on the integration ref where practicable.
