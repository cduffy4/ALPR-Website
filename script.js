// Initialize Map with Minimum and Maximum Zoom Levels in Binghamton Area //
// Set Map Bounds to Restrict Panning Outside of Binghamton Area //

const bounds = L.latLngBounds(
    L.latLng(42.048014, -76.026023), // Southwest corner
    L.latLng(42.154171, -75.811321)  // Northeast corner
);

const map = L.map('map', {
    minZoom: 13,
    maxZoom: 19,
    maxBounds: bounds,
    maxBoundsViscosity: 0.5
}).setView([42.0986, -75.9179], 13);

// Campus Coordinates and Boundary //

const campusCoordinates = [
[-75.959191092625204,42.082947886826503],
[-75.960429194767201,42.0828638902994],
[-75.959577385265405,42.077756406906602],
[-75.964491425889406,42.0775484341641],
[-75.964298254865597,42.075708207682197],
[-75.967615031625598,42.0755252420213],
[-75.9673280540283,42.072448442726298],
[-75.970448894750106,42.072277182355101],
[-75.9712038613728,42.080131822081199],
[-75.974400037509298,42.079934373600501],
[-75.974018479888997,42.0761973828563],
[-75.978252569504804,42.075928885304698],
[-75.977822380688195,42.071261898772697],
[-75.982425782090402,42.070924227048998],
[-75.982752685310402,42.071639673644597],
[-75.980297456688305,42.071817997406598],
[-75.981052583211095,42.079514114544097],
[-75.981234775923696,42.080896038140899],
[-75.982786598509094,42.0807483761619],
[-75.982786227504803,42.081050236371901],
[-75.983387184260295,42.081133281880902],
[-75.983160824978299,42.082180670590901],
[-75.982806155731097,42.082687133673801],
[-75.9798860696107,42.082820443569403],
[-75.979966413132999,42.083648643155499],
[-75.976913324248301,42.083940454445099],
[-75.976996001593804,42.085324493027102],
[-75.978491128806596,42.085540110440199],
[-75.982048628909894,42.085149975315403],
[-75.982090763490007,42.0853614252254],
[-75.981904210354898,42.085497083551601],
[-75.981963179363404,42.085603787035097],
[-75.981975580605905,42.085983629899701],
[-75.981733481043605,42.0862116978617],
[-75.981580155692598,42.0867528841517],
[-75.981131731974102,42.087532114299499],
[-75.980675074297807,42.088450574135898],
[-75.980581587524497,42.088638599050697],
[-75.980485675299903,42.088904396911097],
[-75.978873206551398,42.090535963212801],
[-75.977204845524298,42.0900539435506],
[-75.976101791610503,42.090112327222101],
[-75.975315013846995,42.089629233054602],
[-75.974947575946302,42.089648828186597],
[-75.975364626901793,42.094047741427502],
[-75.975297418545495,42.094051912952601],
[-75.975375732773699,42.095431094230797],
[-75.974453295029207,42.095449283094702],
[-75.973726930765196,42.095204371241699],
[-75.973576639024898,42.095084244990701],
[-75.973375759557698,42.094916048659499],
[-75.973227043462401,42.094804819410797]
,[-75.972956816750298,42.094588830870201],
[-75.972816505292798,42.094496113479103],
[-75.9724781979601,42.094378380934899],
[-75.972292686870802,42.0943577127249],
[-75.972105292912602,42.094363845996597],
[-75.971922932214994,42.094396554102602],
[-75.971752334057697,42.094454631146696],
[-75.971599793834301,42.094535932653201],
[-75.971470941286597,42.094637458902199],
[-75.971370532994001,42.094755462931502],
[-75.971332200084206,42.094819302254599],
[-75.971234947573194,42.095055209429901],
[-75.9707295985135,42.095415604329801],
[-75.962276655607496,42.095101886692099],
[-75.962011127084295,42.0926677808025],
[-75.960578217188001,42.090846178991796],
[-75.960483436840704,42.090344174130998],
[-75.960344313854307,42.089677388910502],
[-75.960158769527396,42.088969585411498],
[-75.960100540730707,42.088136953377997],
[-75.960036989415897,42.087326400913],
[-75.960000135133001,42.086905539484199],
[-75.959970930903097,42.086572009677198],
[-75.959759515095996,42.085562284220103],
[-75.9593969397759,42.084519928180498],
[-75.959377131923901,42.083628190793597],
[-75.959191092625204,42.082947886826503]
];

// Switch coordinates from [lng, lat] to [lat, lng] for Leaflet for Campus Coordinates
// Coordinates from Binghamton University GIS 
const campusCoordsSwitch = campusCoordinates.map(
    ([lng, lat]) => [lat, lng]
);

//Create Leaflet Polygon for Campus Boundary
const CampusBoundary = L.polygon(campusCoordsSwitch);

//ITC Coordinates 
const campusITCCoordinates = [
[42.094947, -75.961884],
[42.094797, -75.959070],
[42.094375, -75.957397],
[42.092143, -75.957529],
[42.092386, -75.960621],
[42.093140, -75.961413],
[42.093745, -75.961869],
[42.094947, -75.961884]
];

//Create Leaflet Polygon for ITC Boundary (apart of Binghamton Campus)
const campusITCBoundary = L.polygon(campusITCCoordinates);

//Add OpenStreetMap and Esri Satellite Imagery Layers to the Map
const streetLayer =
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const satelliteLayer = L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: '&copy; Esri'
});

//Sidebar Elements

const sidebar = document.getElementById('camera-sidebar');
const closeButton = document.getElementById('close-sidebar');
const cameraTitle = document.getElementById('camera-title');
const cameraImage = document.getElementById('camera-image');
const cameraId = document.getElementById('camera-id');
const cameraThumbnails = document.getElementById('camera-thumbnails');

// Camera details elements to be displayed in the sidebar
const cameraType = document.getElementById("camera-type");
const cameraMount = document.getElementById("camera-mount");
const cameraLocation = document.getElementById("camera-location");
const cameraCoordinates = document.getElementById("camera-coordinates");
const cameraDirection = document.getElementById("camera-direction");

// Create Axon PNG for Marker
const axonIcon = L.icon({
    iconUrl: "assets/images/Axon.png",
    iconSize: [35, 35],
    iconAnchor: [17, 17],
    popupAnchor: [0, -17]
});

// Create Flock PNG for Marker
const flockIcon = L.icon({
    iconUrl: "assets/images/Flock.png",
    iconSize: [35, 35],
    iconAnchor: [17, 17],
    popupAnchor: [0, -17]
});

//If No Image is Available, Display "NA.jpg" Placeholder Image
cameraImage.addEventListener("error", () => {
    if (!cameraImage.src.endsWith("/NA.jpg")) {
        cameraImage.src = "assets/images/NA.jpg";
        cameraImage.alt = "No image available";
    }
});

// Resize the map when the sidebar is opened or closed to ensure proper rendering of the map tiles
const resizeObserver = new ResizeObserver(() => {
    map.invalidateSize();
});

resizeObserver.observe(map.getContainer());

//Open camera image in a new tab when clicked
cameraImage.addEventListener("click", () => {
    if (cameraImage.getAttribute("src")) {
        window.open(cameraImage.src, "_blank", "noopener,noreferrer");
    }
});

// Close sidebar
closeButton.addEventListener('click', () => {
    sidebar.classList.remove('open');
    map.getContainer().classList.remove('sidebar-open');
});

// Geographic layer groups
const campusLayer = L.layerGroup().addTo(map);
const offCampusLayer = L.layerGroup().addTo(map);

// Load ALPR camera locations from JSON file and add markers to the map
fetch("alpr_locations.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load camera JSON");
        }

        return response.json();
    })

    .then(alpr_locations => {

        alpr_locations.forEach(alpr_location => {

            // Create camera marker
            const cameraPoint = [
                alpr_location.Latitude,
                alpr_location.Longitude
            ];

            const marker = L.marker(cameraPoint);

            if (alpr_location.onCampus === true) {
                marker.addTo(campusLayer);
            } else {
                marker.addTo(offCampusLayer);
            }

            // Set marker icon based on camera type
            if (alpr_location.camera_type === "Axon") {
                marker.setIcon(axonIcon);
            } else if (alpr_location.camera_type === "Flock") {
                marker.setIcon(flockIcon);
            }

            // Open sidebar when marker is clicked
            marker.on("click", () => {

                // Camera title and information
                cameraTitle.textContent = "Camera Details";

                cameraId.textContent = alpr_location.CAM_ID || "N/A";

                cameraType.textContent = alpr_location.camera_type || "N/A";

                cameraMount.textContent = alpr_location.mount || "N/A";

                cameraLocation.textContent = alpr_location.location || "N/A";

                cameraCoordinates.textContent = `${alpr_location.Latitude}, ${alpr_location.Longitude}`;

                cameraDirection.textContent = alpr_location.direction != null
                    ? `${alpr_location.direction}°`
                    : "N/A";

                // Camera image gallery
                cameraThumbnails.innerHTML = "";

                const images = alpr_location.images || (
                    alpr_location.image ? [alpr_location.image] : []
                );

                // Show thumbnails only if there are multiple images
                cameraThumbnails.style.display =  images.length > 1 ? "flex" : "none";

                cameraImage.style.display = "block";

                if (images.length > 0) {

                    cameraImage.src = images[0];
                    cameraImage.alt = "POV preview for " + alpr_location.CAM_ID;
                    
                    // Create thumbnails for each image
                    images.forEach((image, index) => {

                        const thumbnail = document.createElement("img");

                        thumbnail.src = image;
                        thumbnail.alt = `Camera image ${index + 1}`;
                        thumbnail.classList.add("camera-thumbnail");

                        if (index === 0) {
                            thumbnail.classList.add("active");
                        }

                        thumbnail.addEventListener("click", () => {

                            cameraImage.src = image;

                            document.querySelectorAll(".camera-thumbnail")
                                .forEach(img => img.classList.remove("active"));

                            thumbnail.classList.add("active");

                        });

                        cameraThumbnails.appendChild(thumbnail);

                    });

                } else {
                    
                    cameraImage.src = "assets/images/NA.jpg";
                    cameraImage.alt = "No image available";

                }

                // Display the sidebar and fly to the marker location
                sidebar.classList.add("open");
                map.flyTo(marker.getLatLng(), 17, {
                    duration: 1
                });
                map.getContainer().classList.add("sidebar-open");

            });

        });

    })

    .catch(error => {
        console.error("Error loading ALPR locations:", error);
    });

// Add Layer Control Button to Left Side of the Map //

map.addControl(L.control.layers({
    "Street": streetLayer,
    "Satellite": satelliteLayer
    }, 
    null,
    {
    position: 'topleft'
    }
));

// Create a Leaflet control for the ALPR filter, include radio buttons to select Campus or ALL ALPR cameras, add to map
const alprFilter = L.control({ position: "topleft" });

alprFilter.onAdd = function () {
    const div = L.DomUtil.create("div", "alpr-filter leaflet-bar");

    div.innerHTML = `
        <strong>ALPR Filter</strong>

        <label>
            <input type="radio" name="region" value="all" checked>
            All Binghamton ALPR
        </label>

        <label>
            <input type="radio" name="region" value="campus">
            Campus ALPR
        </label>
    `;

    // Keep clicks and scrolling on the filter from moving the map
    L.DomEvent.disableClickPropagation(div);
    L.DomEvent.disableScrollPropagation(div);

    return div;
};

alprFilter.addTo(map);

// Geographic filter
document.querySelectorAll('input[name="region"]')
    .forEach(input => {
        input.addEventListener("change", event => {
            const selectedRegion = event.target.value;

            // Stop any previous map movement
            map.stop();

            // Close the sidebar whenever the filter changes
            sidebar.classList.remove("open");
            map.getContainer().classList.remove("sidebar-open");

            if (selectedRegion === "campus") {
                map.addLayer(campusLayer);
                map.removeLayer(offCampusLayer);

                // Zoom to the main campus and ITC boundaries
                const campusBounds = CampusBoundary.getBounds();
                campusBounds.extend(campusITCBoundary.getBounds());

                map.fitBounds(campusBounds, {
                    padding: [50, 50]
                });

            } else if (selectedRegion === "all") {
                map.addLayer(campusLayer);
                map.addLayer(offCampusLayer);

                // Return to the original center and zoom
                map.invalidateSize();
                map.flyTo([42.0986, -75.9179], 13, {
                    duration: 0.25
                });
            }
        });
    });