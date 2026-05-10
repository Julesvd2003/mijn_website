// automatisch jaar
document.getElementById("year").textContent =
new Date().getFullYear();


// jobs
const jobs = [
    "Netwerken",
    "Routers & Switches",
    "Sensoren",
    "IoT-apparaten",
    "Firewalls",
    "Slimme netwerken"
];


// klanten ophalen
fetch("https://randomuser.me/api/?results=6")

.then(response => response.json())

.then(data => {

    const users = data.results;

    const container =
    document.getElementById("clients-container");

    users.forEach((user, index) => {

        const klant = document.createElement("div");

        klant.className =
        "col-lg-4 col-md-6 col-12";

        klant.innerHTML = `

        <aside class="card h-100 shadow-sm bg-dark text-white border-0">

            <div class="card-body text-center">

                <div class="mb-3">

                    <img
                    src="${user.picture.large}"
                    alt="Klant"
                    class="img-fluid rounded-circle"
                    style="max-width:150px;">

                </div>

                <h4>
                    ${user.name.first}
                    ${user.name.last}
                </h4>

                <p class="mb-2">
                    ${jobs[index]}
                </p>

                <p>
                    <strong>Land:</strong><br>
                    ${user.location.country}
                </p>

                <p>
                    <strong>E-mail:</strong><br>
                    ${user.email}
                </p>

            </div>

        </aside>
        `;

        container.appendChild(klant);

    });

});