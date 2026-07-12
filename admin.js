import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

async function loadDashboard() {

    const snapshot = await getDocs(collection(db, "orders"));

    let total = 0;
    let pending = 0;
    let printing = 0;
    let ready = 0;
    let delivered = 0;
    let totalRevenue = 0;
    let todaySales = 0;

    snapshot.forEach((doc) => {

        total++;

        const order = doc.data();

        if(order.status === "Pending") pending++;
        if(order.status === "Printing") printing++;
        if(order.status === "Ready") ready++;
        if(order.status === "Delivered") delivered++;
const amount = parseFloat(
    (order.amount || "0").replace("Rs.", "").replace(/,/g, "").trim()
) || 0;

totalRevenue += amount;

if (order.createdAt?.toDate) {

    const orderDate = order.createdAt.toDate();

    const now = new Date();

    if (
        orderDate.getDate() === now.getDate() &&
        orderDate.getMonth() === now.getMonth() &&
        orderDate.getFullYear() === now.getFullYear()
    ) {
        todaySales += amount;
    }

}

    });
    document.getElementById("adminTotalOrders").innerText = total;
    document.getElementById("adminPendingOrders").innerText = pending;
    document.getElementById("adminPrintingOrders").innerText = printing;
    document.getElementById("adminReadyOrders").innerText = ready;
    document.getElementById("adminDeliveredOrders").innerText = delivered;
    
    document.getElementById("todaySales").innerText = "Rs. " + todaySales;
    document.getElementById("totalRevenue").innerText = "Rs. " + totalRevenue;

}

let allOrders = [];

let selectedOrderId = "";

loadDashboard();

const today = new Date();

const dateBox = document.getElementById("todayDate");

if(dateBox){
    dateBox.innerHTML = today.toDateString();
}

async function loadOrders() {

    allOrders = [];

    const table = document.getElementById("adminTable");

    if (!table) return;

    table.innerHTML = "";

    const snapshot = await getDocs(collection(db, "orders"));

    snapshot.forEach((doc) => {

        const order = doc.data();

        allOrders.push({
    id: doc.id,
    ...order
});

    });

renderTable(allOrders);

}

function renderTable(orders){

    const table = document.getElementById("adminTable");

    table.innerHTML = "";

    orders.forEach(order=>{

        table.innerHTML += `
<tr>

<td>${order.id.substring(0,5)}</td>

<td>${order.date || "-"}</td>

<td>${order.name || "-"}</td>

<td>${order.service || "-"}</td>

<td>${order.phone || "-"}</td>

<td>Rs. ${order.amount || 0}</td>

<td>${order.status || "Pending"}</td>

<td>
<button class="viewBtn" data-id="${order.id}">
👁 View
</button>
</td>

</tr>
`;

    });

}

loadOrders();


document.addEventListener("change", async (e) => {

    if (!e.target.classList.contains("statusSelect")) return;

    const id = e.target.dataset.id;
    const status = e.target.value;

    try {

        await updateDoc(doc(db, "orders", id), {
            status: status
        });

        alert("✅ Status Updated");

        loadDashboard();

    } catch (err) {

        console.error(err);
        alert("Status Update Failed");

    }

});

document.addEventListener("click", (e) => {

    if (!e.target.classList.contains("viewBtn")) return;

    const order = allOrders.find(o => o.id === e.target.dataset.id);

    selectedOrderId = order.id;

    if (!order) return;

    document.getElementById("modalName").textContent = order.name || "-";
    document.getElementById("modalEmail").textContent = order.email || "-";
    document.getElementById("modalPhone").textContent = order.phone || "-";
    document.getElementById("modalService").textContent = order.service || "-";
    document.getElementById("modalQuantity").textContent = order.quantity || "-";

    document.getElementById("modalPaper").textContent = order.paperSize || "-";
    document.getElementById("modalPrint").textContent = order.printType || "-";
    document.getElementById("modalSide").textContent = order.printSide || "-";
    document.getElementById("modalUrgent").textContent = order.urgent || "No";

    document.getElementById("modalDate").textContent =
        order.createdAt?.toDate
            ? order.createdAt.toDate().toLocaleString()
            : "-";

    document.getElementById("modalDetails").textContent =
        order.details || "No details";

    document.getElementById("popupStatus").value =
        order.status || "Pending";

    document.getElementById("orderModal").style.display = "block";

});

const searchInput = document.getElementById("searchOrder");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const keyword = this.value.toLowerCase();

        const rows = document.querySelectorAll("#adminTable tr");

        rows.forEach(row => {

            const text = row.innerText.toLowerCase();

            if (text.includes(keyword)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

}

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const keyword = this.value.trim().toLowerCase();

        if (keyword === "") {
            renderTable(allOrders);
            return;
        }

        const filtered = allOrders.filter(order => {

            return (
                (order.name || "").toLowerCase().includes(keyword) ||
                (order.phone || "").toLowerCase().includes(keyword) ||
                (order.service || "").toLowerCase().includes(keyword)
            );

        });

        renderTable(filtered);

    });

}

// =========================
// QUICK ACTION BUTTONS
// =========================

// Print Button
const printBtn = document.getElementById("printBillBtn");

if (printBtn) {
    printBtn.addEventListener("click", () => {
        window.print();
    });
}

// Export PDF (अहिलेलाई Print Dialog खोल्ने)
const pdfBtn = document.getElementById("exportPdfBtn");

if (pdfBtn) {
    pdfBtn.addEventListener("click", () => {
        window.print();
    });
}

// Reports Button
const reportBtn = document.getElementById("reportBtn");

if (reportBtn) {
    reportBtn.addEventListener("click", () => {
        alert("Reports page हामी अर्को step मा बनाउनेछौं।");
    });
}

const closeModal = document.querySelector(".closeModal");

if (closeModal) {
    closeModal.onclick = () => {
        document.getElementById("orderModal").style.display = "none";
    };
}

window.onclick = (e) => {
    const modal = document.getElementById("orderModal");

    if (e.target === modal) {
        modal.style.display = "none";
    }
};

const saveBtn = document.querySelector(".saveBtn");

if (saveBtn) {

    saveBtn.addEventListener("click", async () => {

        if (!selectedOrderId) return;

        const status = document.getElementById("popupStatus").value;

        try {

            await updateDoc(doc(db, "orders", selectedOrderId), {
                status: status
            });

            alert("✅ Status Updated");

            document.getElementById("orderModal").style.display = "none";

            loadDashboard();
            loadOrders();

        } catch (err) {

            console.error(err);
            alert("❌ Update Failed");

        }

    });

}

// =========================
// ADMIN LOGOUT
// =========================

const adminLogout = document.getElementById("adminLogout");

if (adminLogout) {
    adminLogout.addEventListener("click", function (e) {
        e.preventDefault();

        if (confirm("Are you sure you want to logout?")) {

            localStorage.clear();
            sessionStorage.clear();

            window.location.replace("admin-login.html");
        }
    });
}