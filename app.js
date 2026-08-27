/* =========================
   UTILITIES
======================== */
function showToast(message){

    const toast =
        document.getElementById("toast");

    toast.textContent =
        message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer =
        setTimeout(
            () => toast.classList.remove("show"),
            2500
        );
}


/* =========================
   MOBILE MENU
========================= */

function toggleMenu(){

    const nav =
        document.getElementById("mobileNav");

    nav.style.display =
        nav.style.display === "none"
        ? "block"
        : "none";

}

function closeMenu(){

    document.getElementById(
        "mobileNav"
    ).style.display = "none";

}


/* =========================
   BOOKING SCROLL
========================= */

function scrollToBooking(){

    document
        .getElementById("book")
        .scrollIntoView({
            behavior:"smooth"
        });

}


/* =========================
   BOOKING MODAL
========================= */

function openBooking(){

    document
        .getElementById("bookingModal")
        .classList.add("show");

    const date =
        document.getElementById("modalDate");

    if(!date.value){

        date.value =
            new Date()
            .toISOString()
            .split("T")[0];

    }

    // Copy current booking card values into the modal for convenience
    try{
        const mainPickup = document.getElementById("pickup").value || "";
        const mainDrop = document.getElementById("drop").value || "";
        const mainWeight = document.getElementById("weight").value || "";

        document.getElementById("modalPickup").value = mainPickup;
        document.getElementById("modalDrop").value = mainDrop;
        document.getElementById("modalWeight").value = mainWeight;
    }catch(e){
        // ignore if elements are missing
    }
}


/* =========================
   CLOSE MODAL
========================= */

function closeModal(id){

    document
        .getElementById(id)
        .classList.remove("show");

}


/* =========================
   DISTANCE
========================= */

function getDistance(city){

    const c =
        city
        .toLowerCase()
        .replace(/\s+/g,"");

    const data = {

        chennai:500,
        bangalore:350,
        kochi:190,
        hyderabad:900,
        mumbai:1350,
        delhi:2300,
        pune:1150,
        madurai:220

    };

    return data[c] || 400;
}


/* =========================
   FARE
========================= */

function calculateFare(){

    const from =
        document
        .getElementById("pickup")
        .value
        .trim();

    const to =
        document
        .getElementById("drop")
        .value
        .trim();

    const weight =
        Number(
            document
            .getElementById("weight")
            .value
        );

    const rate =
        Number(
            document
            .getElementById("truck")
            .value
        );

    const result =
        document
        .getElementById("bookingResult");


    if(!from || !to || !weight){

        result.style.display =
            "block";

        result.innerText =
            "Please enter pickup, destination and load weight.";

        return;

    }


    const distance =
        getDistance(to);

    const base =
        Math.round(
            distance * rate
        );

    const toll =
        Math.round(
            distance * 1.8
        );

    const total =
        base + toll;


    result.style.display =
        "block";

    result.innerHTML = `

        <strong>
            Estimated ${from} → ${to}
        </strong>

        <br><br>

        Distance:
        <strong>${distance} km</strong>

        &nbsp; • &nbsp;

        Base freight:
        <strong>
            ₹${base.toLocaleString()}
        </strong>

        &nbsp; • &nbsp;

        Toll/charges:
        <strong>
            ₹${toll.toLocaleString()}
        </strong>

        &nbsp; • &nbsp;

        Estimated total:
        <strong
            style="color:#ff6b00;">
            ₹${total.toLocaleString()}
        </strong>

    `;

    showToast(
        "Fare calculated successfully"
    );

}


/* =========================
   ROUTE SELECT
========================= */

function selectRoute(city){

    document
        .getElementById("drop")
        .value = city;

    scrollToBooking();

    showToast(
        "Route selected: Coimbatore → " +
        city
    );

}


/* =========================
   TRUCK DETAILS
========================= */

function showTruck(
    name,
    capacity,
    type,
    suitable,
    rate
){

    document
        .getElementById("truckTitle")
        .innerText = name;


    document
        .getElementById("truckDetails")
        .innerHTML = `

        <div style="
            display:grid;
            grid-template-columns:1fr 1fr;
            gap:12px;">

            <div
                style="
                background:#f8fafc;
                padding:15px;
                border-radius:11px;">

                <small
                    style="color:#667085;">
                    Capacity
                </small>

                <strong
                    style="display:block;margin-top:5px;">
                    ${capacity}
                </strong>

            </div>


            <div
                style="
                background:#f8fafc;
                padding:15px;
                border-radius:11px;">

                <small
                    style="color:#667085;">
                    Type
                </small>

                <strong
                    style="display:block;margin-top:5px;">
                    ${type}
                </strong>

            </div>


            <div
                style="
                background:#f8fafc;
                padding:15px;
                border-radius:11px;">

                <small
                    style="color:#667085;">
                    Best For
                </small>

                <strong
                    style="display:block;margin-top:5px;">
                    ${suitable}
                </strong>

            </div>


            <div
                style="
                background:#f8fafc;
                padding:15px;
                border-radius:11px;">

                <small
                    style="color:#667085;">
                    Indicative Rate
                </small>

                <strong
                    style="
                    display:block;
                    margin-top:5px;
                    color:#ff6b00;">
                    ${rate}
                </strong>

            </div>

        </div>

    `;


    document
        .getElementById("truckModal")
        .classList.add("show");

}


/* =========================
   SUBMIT BOOKING
========================= */

function submitBooking(){

    const pickup =
        document
        .getElementById("modalPickup")
        .value
        .trim();

    const drop =
        document
        .getElementById("modalDrop")
        .value
        .trim();

    const weight =
        Number(
            document
            .getElementById("modalWeight")
            .value
        );

    const phone =
        document
        .getElementById("modalPhone")
        .value
        .trim();

    const address =
        document
        .getElementById("modalAddress")
        .value
        .trim();

    const date =
        document
        .getElementById("modalDate")
        .value;



    if(
        !pickup ||
        !drop ||
        !weight ||
        !phone ||
        !address ||
        !date
    ){

        showToast(
            "Please complete all required details"
        );

        return;

    }


    const bookingId =
        "SL-" +
        Math.floor(
            100000 +
            Math.random() * 900000
        );

    const booking = {
        id: bookingId,
        pickup: pickup,
        drop: drop,
        date: date,
        weight: weight,
        phone: phone,
        address: address,
        status: 'Pending',
        driver: '',
        progress: 0,
        createdAt: new Date().toISOString()
    };

    // Save booking to localStorage
    try{
        const raw = localStorage.getItem('smartlorry_bookings');
        const arr = raw ? JSON.parse(raw) : [];
        arr.unshift(booking);
        localStorage.setItem('smartlorry_bookings', JSON.stringify(arr));
        // set current tracking to this booking
        localStorage.setItem('smartlorry_current', bookingId);
    }catch(e){
        console.error('storage error', e);
    }

    closeModal("bookingModal");

    showToast(
        "Booking " +
        bookingId +
        " created successfully"
    );

    // Display a brief booking summary under the booking card
    try{
        const result = document.getElementById("bookingResult");
        result.style.display = "block";
        result.innerHTML = `
            <strong>Booking ${bookingId} confirmed</strong>
            <br><br>
            Pickup: ${pickup}
            <br>
            Delivery: ${drop}
            <br>
            Pickup date: ${date}
            <br>
            Weight: ${weight} kg
            <br>
            Phone: ${phone}
            <br>
            Address: ${address}
        `;
    }catch(e){
        // ignore if bookingResult not present
    }


    setTimeout(
        () => {

            document
                .getElementById("tracking")
                .scrollIntoView({
                    behavior:"smooth"
                });

        },
        700
    );

}


/* =========================
   TRACKING
========================= */

function refreshTracking(){

    const locations = [

        "Sulur",
        "Palladam",
        "Avinashi",
        "Kangeyam",
        "Hosur"

    ];

    const location =
        locations[
            Math.floor(
                Math.random() *
                locations.length
            )
        ];


    const progress =
        // if a booking is selected use its progress and increment it, otherwise random
        (function(){
            try{
                const currentId = localStorage.getItem('smartlorry_current');
                if(currentId){
                    const raw = localStorage.getItem('smartlorry_bookings');
                    const arr = raw ? JSON.parse(raw) : [];
                    const b = arr.find(x => x.id === currentId);
                    if(b){
                        // increase progress slowly
                        b.progress = Math.min(100, (b.progress || 0) + Math.floor(5 + Math.random()*15));
                        // update status
                        if(b.progress >= 100) b.status = 'Delivered';
                        localStorage.setItem('smartlorry_bookings', JSON.stringify(arr));
                        return b.progress;
                    }
                }
            }catch(e){/* ignore */}
            return Math.floor(55 + Math.random() * 38);
        })();


    document
        .getElementById(
            "trackLocation"
        )
        .innerText =
        location;


    document
        .getElementById(
            "timelineLocation"
        )
        .innerText =
        location;


    document
        .getElementById(
            "progress"
        )
        .style.width =
        progress + "%";


    document
        .getElementById(
            "progressText"
        )
        .innerText =
        progress + "%";


    document
        .getElementById(
            "truckMarker"
        )
        .style.left =
        (15 + progress * .68) +
        "%";


    showToast(
        "Live location updated"
    );

}


/* =========================
   DRIVER
========================= */

function contactDriver(){

    showToast(
        "Driver contact request sent"
    );

}


/* =========================
   FAQ
========================= */

function toggleFAQ(button){

    const faq =
        button.parentElement;

    const wasOpen =
        faq.classList.contains("open");


    document
        .querySelectorAll(".faq")
        .forEach(
            item =>
                item.classList.remove("open")
        );


    if(!wasOpen){

        faq.classList.add("open");

    }


    const icon =
        button.querySelector("span");

    icon.innerText =
        faq.classList.contains("open")
        ? "−"
        : "＋";

}


/* =========================
   CLOSE MODAL OUTSIDE
========================= */

window.addEventListener(
    "click",
    function(event){

        document
            .querySelectorAll(".modal")
            .forEach(
                modal => {

                    if(
                        event.target === modal
                    ){

                        modal.classList.remove(
                            "show"
                        );

                    }

                }
            );

    }
);


/* =========================
   AUTO TRACKING DEMO
========================= */

setInterval(
    refreshTracking,
    15000
);

