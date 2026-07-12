import { auth, db } from "./firebase.js";

const modal = document.getElementById("orderModal");
const closeBtn = document.querySelector(".closeModal");

import {
    collection,
    query,
    where,
    getDocs,
    orderBy,
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    loadOrders(user.uid);

});

async function loadOrders(uid) {

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});

window.addEventListener("click", (e) => {

    if (e.target === modal) {
        modal.style.display = "none";
    }

});

const q = query(
    collection(db, "orders"),
    where("uid", "==", uid),
);

    const snapshot = await getDocs(q);

    document.getElementById("totalOrders").textContent = snapshot.size;

let active = 0;

snapshot.forEach((doc) => {
    const order = doc.data();

if (
    order.status === "Pending" ||
    order.status === "Printing" ||
    order.status === "Ready"
) {
    active++;
}
});

document.getElementById("activeOrders").textContent = active;

    const table = document.getElementById("myOrdersBody");

table.innerHTML = "";

if (snapshot.empty) {

    table.innerHTML = `
        <tr>
            <td colspan="6">📦 No Orders Found</td>
        </tr>
    `;

    return;
}

snapshot.forEach((orderDoc) => {

    const order = orderDoc.data();

    table.insertAdjacentHTML("beforeend", `
    <tr>

        <td>${orderDoc.id.substring(0,5)}</td>

        <td>
${
order.createdAt
? new Date(order.createdAt.seconds * 1000).toLocaleDateString()
: "-"
}
</td>

<td>
    <div class="customerInfo">
        <i class="fas fa-user-circle"></i>
        <span>${order.name || "Customer"}</span>
    </div>
</td>

<td>${order.service || "-"}</td>

<td>${order.quantity || "-"}</td>

<td>
    <span class="amountBadge">
        ${order.amount || 0}
    </span>
</td>

<td>
    <span class="${(order.status || 'Pending').toLowerCase()}">
        ${order.status || "Pending"}
    </span>
</td>

<td>
<div class="actionBtns">

    <button class="viewBtn">
        <i class="fas fa-eye"></i> View
    </button>

    ${
        (order.status || "Pending") === "Pending"
        ?
        `<button class="cancelBtn" title="Cancel Order">
            <i class="fas fa-trash"></i>
        </button>`
        :
        ""
    }

    ${
        order.fileURL
        ?
        `<button class="downloadBtn">
            <i class="fas fa-download"></i>
        </button>`
        :
        ""
    }

</div>
</td>

    </tr>
    `);
    

const currentRow = table.lastElementChild;

currentRow.querySelector(".viewBtn").addEventListener("click", () => {

    console.log("View clicked", orderDoc.id);

    document.getElementById("modalOrderId").textContent = orderDoc.id.substring(0,5);

    document.getElementById("modalName").textContent =
        order.name || "-";

    document.getElementById("modalPhone").textContent =
        order.phone || "-";

    document.getElementById("modalService").textContent =
        order.service || "-";

    document.getElementById("modalQuantity").textContent =
        order.quantity || "-";

    document.getElementById("modalAmount").textContent =
        order.amount || "-";

    document.getElementById("modalStatus").textContent =
        order.status || "-";

    document.getElementById("modalDetails").textContent =
        order.details || "-";

    modal.style.display = "block";

});

const cancelBtn = currentRow.querySelector(".cancelBtn");

if (cancelBtn) {

    cancelBtn.addEventListener("click", async () => {

        if (!confirm("Are you sure you want to cancel this order?")) {
            return;
        }

        await deleteDoc(doc(db, "orders", orderDoc.id));

        alert("Order cancelled successfully.");

        loadOrders(uid);

    });

}

});

}

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const value = searchInput.value.toLowerCase();

        const rows = document.querySelectorAll("#myOrdersBody tr");

        rows.forEach((row) => {

            if (row.innerText.toLowerCase().includes(value)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

}

const statusFilter = document.getElementById("statusFilter");

if (statusFilter) {

    statusFilter.addEventListener("change", () => {

        const value = statusFilter.value.toLowerCase();

        const rows = document.querySelectorAll("#myOrdersBody tr");

        rows.forEach((row) => {

            const statusCell = row.querySelector("td:nth-child(6)");

            if (!statusCell) return;

            if (
                value === "all" ||
                statusCell.innerText.toLowerCase() === value
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

}

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    // पहिले save गरिएको theme load गर्ने
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("theme", "dark");
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';

        } else {

            localStorage.setItem("theme", "light");
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';

        }

    });

}
