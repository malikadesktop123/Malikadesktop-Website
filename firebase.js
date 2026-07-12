import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import {
    getStorage,
    ref,
    uploadBytes,
    getDownloadURL
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-storage.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  addDoc,
  collection,
  query,
  where,
  getDocs,
  updateDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  sendEmailVerification
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBrZvQy2v7I9wU0wHoVzmCJT8fwi7GmwD0",
  authDomain: "malikadesktop1.firebaseapp.com",
  projectId: "malikadesktop1",
  storageBucket: "malikadesktop1.firebasestorage.app",
  messagingSenderId: "999856094087",
  appId: "1:999856094087:web:abdf2463eb49aa07cdb122"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

  const userCredential = await createUserWithEmailAndPassword(auth, email, password);

  await sendEmailVerification(userCredential.user);
  await setDoc(doc(db, "users", userCredential.user.uid), {
    name: name,
    email: email,
    role: "customer",
    createdAt: new Date()
});

  alert("Account created successfully! Please check your email and verify your account.");

  window.location.href = "login.html";
    } catch (error) {
      alert(error.message);
    }
  });
}

const loginForm = document.getElementById("loginForm");
const adminLoginForm = document.getElementById("adminLoginForm");
console.log("Login Form =", loginForm);
console.log(loginForm);

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

try {

  const userCredential = await signInWithEmailAndPassword(auth, email, password);

  if (!userCredential.user.emailVerified) {
    alert("Please verify your email first.");
    await signOut(auth);
    return;
  }

  console.log("Login Success:", userCredential.user);

  alert("Login Successful!");

  window.location.href = "index.html";

} catch (error) {

  console.log("Login Error:", error);

  alert(error.message);

}
onAuthStateChanged(auth, (user) => {

if (
    window.location.pathname.includes("dashboard.html") ||
    window.location.pathname.includes("order.html") ||
    window.location.pathname.includes("myorders.html")
) {

    if (!user) {
        window.location.href = "login.html";
    }

}

});

  });

}

const loginLink = document.getElementById("loginLink");
const logoutLink = document.getElementById("logoutLink");
const adminLink = document.getElementById("adminLink");

const dashboardLink = document.getElementById("dashboardLink");
const newOrderLink = document.getElementById("newOrderLink");
const myOrdersLink = document.getElementById("myOrdersLink");

const servicesLink = document.getElementById("servicesLink");
const pricingLink = document.getElementById("pricingLink");
const galleryLink = document.getElementById("galleryLink");
const aboutLink = document.getElementById("aboutLink");
const contactLink = document.getElementById("contactLink");

onAuthStateChanged(auth, (user) => {

  if (!loginLink || !logoutLink) return;

if (user) {

    loginLink.style.display = "none";
    logoutLink.style.display = "block";
    if (adminLink) adminLink.style.display = "none";

    if (dashboardLink) dashboardLink.style.display = "block";
    if (newOrderLink) newOrderLink.style.display = "block";
    if (myOrdersLink) myOrdersLink.style.display = "block";

    if (servicesLink) servicesLink.style.display = "none";
    if (pricingLink) pricingLink.style.display = "none";
    if (galleryLink) galleryLink.style.display = "none";
    if (aboutLink) aboutLink.style.display = "none";
    if (contactLink) contactLink.style.display = "none";

} else {

    loginLink.style.display = "block";
    logoutLink.style.display = "none";
    if (adminLink) adminLink.style.display = "block";

    if (dashboardLink) dashboardLink.style.display = "none";
    if (newOrderLink) newOrderLink.style.display = "none";
    if (myOrdersLink) myOrdersLink.style.display = "none";

    if (servicesLink) servicesLink.style.display = "block";
    if (pricingLink) pricingLink.style.display = "block";
    if (galleryLink) galleryLink.style.display = "block";
    if (aboutLink) aboutLink.style.display = "block";
    if (contactLink) contactLink.style.display = "block";
}

});

const logoutBtn = document.getElementById("logoutBtn");

const dashboardLogout = document.getElementById("dashboardLogout");

if (logoutBtn || dashboardLogout) {

  const btn = logoutBtn || dashboardLogout;

  btn.addEventListener("click", async (e) => {
    
    console.log("Logout button clicked");

    e.preventDefault();

    try {
      await signOut(auth);

      console.log("SignOut Success");

      alert("Logged out successfully!");
      location.replace("index.html");
    } catch (error) {
      alert(error.message);
    }
  });
}

const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

  forgotPassword.addEventListener("click", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value;

    if (!email) {
      alert("Please enter your email first.");
      return;
    }

    try {

      await sendPasswordResetEmail(auth, email);

      alert("Password reset email has been sent.");

    } catch (error) {

      alert(error.message);

    }

  });

}



const userInfo = document.getElementById("userInfo");
const userName = document.getElementById("userName");

onAuthStateChanged(auth, async (user) => {

    if (!user) {
    if (userInfo) userInfo.style.display = "none";
    return;
}

if (!userName) return;

    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

if (userSnap.exists()) {

    userName.innerText = userSnap.data().name;

    const topUserName = document.getElementById("topUserName");

    if (topUserName) {
        topUserName.innerText = userSnap.data().name;
    }

} else {

    userName.innerText = user.email;

    const topUserName = document.getElementById("topUserName");

    if (topUserName) {
        topUserName.innerText = user.email;
    }

}

    if (userInfo) userInfo.style.display = "block";

});

const customerName = document.getElementById("customerName");

onAuthStateChanged(auth, async (user) => {

    if (!user || !customerName) return;

    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
        customerName.value = userSnap.data().name;
    }

});

const orderForm = document.getElementById("orderForm");

let submitBtn = null;

if (orderForm) {
    submitBtn = orderForm.querySelector('button[type="submit"]') || orderForm.querySelector("button");
}

console.log("Order form found:", orderForm);



if (orderForm) {

    orderForm.addEventListener("submit", async (e) => {

      

        e.preventDefault();

        if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = "⏳ Placing Order...";
}

        const user = auth.currentUser;

        console.log(user);
        

        const phone = document.getElementById("phone").value;
        const service = document.getElementById("service").value;
        const details = document.getElementById("details").value;
        const file = document.getElementById("orderFile").files[0];
        const quantity = document.getElementById("quantity").value;
        const amount = document.getElementById("amount").value;

        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);
        
        

        console.log(userSnap.data());
        
        const name = userSnap.data().name;
        let fileURL = "";
/*
if (file) {

    const storageRef = ref(
        storage,
        `orders/${user.uid}/${Date.now()}_${file.name}`
    );

    
    
    await uploadBytes(storageRef, file);

    alert("After Upload");

    fileURL = await getDownloadURL(storageRef);

}
*/

          
          await addDoc(collection(db, "orders"), {
          
            uid: user.uid,
            name: name,
            email: user.email,
            phone: phone,
            service: service,
            quantity: quantity,
            amount: amount,
            details: details,
            status: "Pending",
            createdAt: new Date(),
            fileURL: fileURL,

        });

alert("✅ Order Placed Successfully!");

document.getElementById("orderForm").reset();

document.getElementById("amount").value = "";
document.getElementById("summaryService").innerText = "-";
document.getElementById("summaryQty").innerText = "0";
document.getElementById("summaryAmount").innerText = "Rs. 0";

        alert("Order Placed Successfully!");

        orderForm.reset();

        document.getElementById("customerName").value = name;

    });

}

const totalOrders = document.getElementById("totalOrders");

if (totalOrders) {

    onAuthStateChanged(auth, async (user) => {

        if (!user) return;

        const q = query(
            collection(db, "orders"),
            where("uid", "==", user.uid)
        );

        const querySnapshot = await getDocs(q);

        totalOrders.innerText = querySnapshot.size;

    });

}

const pendingOrders = document.getElementById("pendingOrders");

if (pendingOrders) {

    onAuthStateChanged(auth, async (user) => {

        if (!user) return;

        const q = query(
            collection(db, "orders"),
            where("uid", "==", user.uid),
            where("status", "==", "Pending")
        );

        const querySnapshot = await getDocs(q);

        pendingOrders.innerText = querySnapshot.size;

    });

}

const completedOrders = document.getElementById("completedOrders");

if (completedOrders) {

    onAuthStateChanged(auth, async (user) => {

        if (!user) return;

        const q = query(
            collection(db, "orders"),
            where("uid", "==", user.uid),
            where("status", "==", "Delivered")
        );

        const querySnapshot = await getDocs(q);

        completedOrders.innerText = querySnapshot.size;

    });

}

const ordersContainer = document.getElementById("ordersContainer");

if (ordersContainer) {

    onAuthStateChanged(auth, async (user) => {

        if (!user) return;

        const q = query(
            collection(db, "orders"),
            where("uid", "==", user.uid)
        );

        const querySnapshot = await getDocs(q);

        ordersContainer.innerHTML = "";

        ordersContainer.innerHTML = `
    <div class="order-card">
        <h3>TEST CARD</h3>
        <p>If you can see this, ordersContainer is working.</p>
    </div>
`;

        querySnapshot.forEach((doc) => {

            const order = doc.data();

            ordersContainer.innerHTML += `
                <div class="order-card">

                    <h3>🖨️ ${order.service}</h3>

                    <span class="status-badge ${(order.status || "Pending").toLowerCase()}">
                        ${order.status || "Pending"}
                    </span>

                    <div class="order-info">
                        <span>📦 Qty: ${order.quantity || "-"}</span>
                        <span>💰 Rs. ${order.amount || 0}</span>
                    </div>

                    <div class="order-info">
                        <span>📞 ${order.phone}</span>
                    </div>

                    <button class="view-btn">
                        👁 View Details
                    </button>

                </div>
            `;

        });

    });

}

const recentOrders = document.getElementById("recentOrders");

if (recentOrders) {

    onAuthStateChanged(auth, async (user) => {

        if (!user) return;

        const q = query(
            collection(db, "orders"),
            where("uid", "==", user.uid)
        );

        const querySnapshot = await getDocs(q);

        recentOrders.innerHTML = "";

        console.log("Orders found:", querySnapshot.size);
        
        let rowNumber = 1;

        querySnapshot.forEach((doc) => {

            const order = doc.data();

            recentOrders.innerHTML += `
<tr>

    <td>${rowNumber++}</td>

    <td>${order.date || "-"}</td>

    <td>${order.customer || order.name || "-"}</td>

    <td>${order.service || "-"}</td>

    <td>${order.phone || "-"}</td>

    <td>
        <span class="status-badge ${(order.status || "Pending").toLowerCase()}">
            ${order.status || "Pending"}
        </span>
    </td>

<td>

    <button class="table-btn view-btn" data-id="${doc.id}" title="View">
        <i class="fas fa-eye"></i>
    </button>

    ${
        order.status === "Pending"
        ? `
        <button class="table-btn delete-btn" data-id="${doc.id}" title="Delete">
            <i class="fas fa-trash"></i>
        </button>
        `
        : ""
    }

</td>

        </tr>
        `;

        });

    });

}

const ordersChart = document.getElementById("ordersChart");

if (ordersChart) {

    onAuthStateChanged(auth, async (user) => {

        if (!user) return;

        // Total Orders
        const totalQuery = query(
            collection(db, "orders"),
            where("uid", "==", user.uid)
        );

        const totalSnapshot = await getDocs(totalQuery);

        // Pending Orders
        const pendingQuery = query(
            collection(db, "orders"),
            where("uid", "==", user.uid),
            where("status", "==", "Pending")
        );

        const pendingSnapshot = await getDocs(pendingQuery);

        // Delivered Orders
        const deliveredQuery = query(
            collection(db, "orders"),
            where("uid", "==", user.uid),
            where("status", "==", "Delivered")
        );

        const deliveredSnapshot = await getDocs(deliveredQuery);

        new Chart(ordersChart, {
            type: "bar",
            data: {
                labels: ["Total", "Pending", "Delivered"],
                datasets: [{
                    label: "Orders",
                    data: [
                        totalSnapshot.size,
                        pendingSnapshot.size,
                        deliveredSnapshot.size
                    ]
                }]
            }
        });

    });

}

const adminTotalOrders = document.getElementById("adminTotalOrders");

if (adminTotalOrders) {

    const querySnapshot = await getDocs(collection(db, "orders"));

    adminTotalOrders.innerText = querySnapshot.size;

}

const adminPendingOrders = document.getElementById("adminPendingOrders");

if (adminPendingOrders) {

    const pendingQuery = query(
        collection(db, "orders"),
        where("status", "==", "Pending")
    );

    const pendingSnapshot = await getDocs(pendingQuery);

    adminPendingOrders.innerText = pendingSnapshot.size;

}

const adminPrintingOrders = document.getElementById("adminPrintingOrders");

if (adminPrintingOrders) {

    const printingQuery = query(
        collection(db, "orders"),
        where("status", "==", "Printing")
    );

    const printingSnapshot = await getDocs(printingQuery);

    adminPrintingOrders.innerText = printingSnapshot.size;

}

const adminReadyOrders = document.getElementById("adminReadyOrders");

if (adminReadyOrders) {

    const readyQuery = query(
        collection(db, "orders"),
        where("status", "==", "Ready")
    );

    const readySnapshot = await getDocs(readyQuery);

    adminReadyOrders.innerText = readySnapshot.size;

}

const todaySales = document.getElementById("todaySales");

if (todaySales) {

    const ordersSnapshot = await getDocs(collection(db, "orders"));

    let total = 0;

    const today = new Date().toDateString();

    ordersSnapshot.forEach((doc) => {

        const order = doc.data();

        if (!order.createdAt) return;

        const amount = parseFloat(order.amount);

        if (!isNaN(amount)) {
        total += amount;
        }

    });

    todaySales.innerText = "Rs. " + total.toLocaleString();

}

const adminDeliveredOrders = document.getElementById("adminDeliveredOrders");

if (adminDeliveredOrders) {

    const deliveredQuery = query(
        collection(db, "orders"),
        where("status", "==", "Delivered")
    );

    const deliveredSnapshot = await getDocs(deliveredQuery);

    adminDeliveredOrders.innerText = deliveredSnapshot.size;

}

const adminTable = document.getElementById("adminTable");
const searchOrder = document.getElementById("searchOrder");

if (adminTable) {

    const querySnapshot = await getDocs(collection(db, "orders"));

    adminTable.innerHTML = "";

    let allOrders = [];

    querySnapshot.forEach((doc) => {

        const order = doc.data();

        allOrders.push({ id: doc.id, ...order });

adminTable.innerHTML += `
<tr>

    <td>${order.name}</td>

    <td>${order.service}</td>

    <td>${order.phone}</td>

    <td>
    <span class="amountBadge">
        Rs. ${order.amount || 0}
    </span>
</td>

    <td>${new Date(order.createdAt.seconds * 1000).toLocaleDateString()}</td>

    <td>
        <select class="statusSelect" data-id="${doc.id}">
            <option value="Pending" ${order.status=="Pending"?"selected":""}>Pending</option>
            <option value="Printing" ${order.status=="Printing"?"selected":""}>Printing</option>
            <option value="Ready" ${order.status=="Ready"?"selected":""}>Ready</option>
            <option value="Delivered" ${order.status=="Delivered"?"selected":""}>Delivered</option>
        </select>
    </td>

    <td>
        <button
            class="viewBtn"
            data-name="${order.name}"
            data-email="${order.email}"
            data-phone="${order.phone}"
            data-service="${order.service}"
            data-details="${order.details}"
            data-status="${order.status}"
            data-date="${new Date(order.createdAt.seconds * 1000).toLocaleString()}">

            👁 View

        </button>

        <button
    class="printBtn"
    data-name="${order.name}"
    data-phone="${order.phone}"
    data-service="${order.service}"
    data-quantity="${order.quantity}"
    data-amount="${order.amount}"
    data-status="${order.status}"
    data-date="${new Date(order.createdAt.seconds * 1000).toLocaleString()}">

    🖨 Print

</button>
    </td>

</tr>
`;

});

const statusSelects = document.querySelectorAll(".statusSelect");

statusSelects.forEach((select) => {

    select.addEventListener("change", async () => {

        const orderId = select.dataset.id;
        const newStatus = select.value;

        try {

            await updateDoc(doc(db, "orders", orderId), {
                status: newStatus
            });

            alert("Status Updated Successfully!");

            select.parentElement.previousElementSibling.innerHTML =
            `<span class="${newStatus.toLowerCase()}">${newStatus}</span>`;

        } catch (error) {
            alert(error.message);
        }

    });

});

const orderModal = document.getElementById("orderModal");
const closeModal = document.querySelector(".closeModal");

document.addEventListener("click", (e) => {

    if (!e.target.classList.contains("viewBtn")) return;

    orderModal.style.display = "block";

    document.getElementById("modalName").innerText = e.target.dataset.name;
    document.getElementById("modalEmail").innerText = e.target.dataset.email;
    document.getElementById("modalPhone").innerText = e.target.dataset.phone;
    document.getElementById("modalService").innerText = e.target.dataset.service;
    document.getElementById("modalDetails").innerText = e.target.dataset.details;
    document.getElementById("modalStatus").innerText = e.target.dataset.status;
    document.getElementById("modalDate").innerText = e.target.dataset.date;

});

closeModal.addEventListener("click", () => {
    orderModal.style.display = "none";
});

const closeBtn = document.querySelector(".closeBtn");

closeBtn.addEventListener("click", () => {

    orderModal.style.display = "none";

});

const todayDate = document.getElementById("todayDate");

if (todayDate) {

    const today = new Date();

    todayDate.innerText = today.toDateString();

}

}

if (adminLoginForm) {

    adminLoginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = document.getElementById("adminEmail").value;
        const password = document.getElementById("adminPassword").value;

        try {

            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            const userRef = doc(db, "users", userCredential.user.uid);
            const userSnap = await getDoc(userRef);

            if (!userSnap.exists()) {
                alert("User not found.");
                return;
            }

            if (userSnap.data().role !== "admin") {
                alert("Access Denied! You are not an Admin.");
                await signOut(auth);
                return;
            }

            alert("Welcome Admin!");

            window.location.href = "admin.html";

        } catch (error) {

            alert(error.message);

        }

    });

}


// =====================
// View Order
// =====================
document.addEventListener("click", async (e) => {

    const btn = e.target.closest(".view-btn");
    if (!btn) return;

    const orderId = btn.dataset.id;

    try {

        const orderSnap = await getDoc(doc(db, "orders", orderId));

        if (!orderSnap.exists()) {
            alert("Order not found!");
            return;
        }

        const order = orderSnap.data();

        document.getElementById("viewCustomer").textContent =
            order.customer || order.name || "-";

        document.getElementById("viewPhone").textContent =
            order.phone || "-";

        document.getElementById("viewService").textContent =
            order.service || "-";

        document.getElementById("viewDate").textContent =
            order.date || "-";

        document.getElementById("viewStatus").textContent =
            order.status || "-";

        document.getElementById("viewModal").style.display = "flex";

    } catch (error) {

        console.error(error);
        alert(error.message);

    }

});

const closeViewModal = document.getElementById("closeViewModal");

if (closeViewModal) {

    closeViewModal.addEventListener("click", () => {

        document.getElementById("viewModal").style.display = "none";

    });

}

document.addEventListener("click", async (e) => {

    const btn = e.target.closest(".delete-btn");
    if (!btn) return;

    const orderId = btn.dataset.id;

    const confirmDelete = confirm("Are you sure you want to delete this order?");

    if (!confirmDelete) return;

    try {

        await deleteDoc(doc(db, "orders", orderId));

        alert("Order deleted successfully!");

        location.reload();

    } catch (error) {

        console.error(error);
        alert(error.message);

    }

});

// =====================
// Open Edit Modal
// =====================
document.addEventListener("click", async (e) => {

    const btn = e.target.closest(".edit-btn");
    if (!btn) return;

    const orderId = btn.dataset.id;

    try {

        const orderRef = doc(db, "orders", orderId);
        const orderSnap = await getDoc(orderRef);

        if (!orderSnap.exists()) {
            alert("Order not found!");
            return;
        }

        const order = orderSnap.data();

        document.getElementById("editOrderId").value = orderId;
        document.getElementById("editStatus").value = order.status || "Pending";

        document.getElementById("editModal").style.display = "flex";

    } catch (error) {
        console.error(error);
        alert(error.message);
    }

});

// Close Edit Modal
const closeEditModal = document.getElementById("closeEditModal");

if (closeEditModal) {

    closeEditModal.addEventListener("click", () => {

        document.getElementById("editModal").style.display = "none";

    });

}


// =====================
// Save Updated Status
// =====================

const saveStatusBtn = document.getElementById("saveStatusBtn");

if (saveStatusBtn) {

    saveStatusBtn.addEventListener("click", async () => {

        const orderId = document.getElementById("editOrderId").value;
        const status = document.getElementById("editStatus").value;

        try {

            await updateDoc(doc(db, "orders", orderId), {
                status: status
            });

            alert("Status updated successfully!");

            document.getElementById("editModal").style.display = "none";

            location.reload();

        } catch (error) {

            console.error(error);
            alert(error.message);

        }

    });

}
