const toast = document.getElementById("toast");
const orderDetails = document.getElementById("orderDetails");
const copyOrderButton = document.getElementById("copyOrder");

let selectedOrder = null;
let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

async function copyText(text, successMessage = "Berhasil disalin.") {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = text;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "fixed";
      temporaryInput.style.opacity = "0";
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand("copy");
      temporaryInput.remove();
      if (!copied) throw new Error("Copy command was not successful");
    }
    showToast(successMessage);
  } catch (error) {
    showToast("Gagal menyalin. Silakan salin teks secara manual.");
  }
}

document.getElementById("copyUsername").addEventListener("click", () => {
  copyText("Username Roblox: Lisaaa3117 (@Lisaaa3117)", "Username Roblox berhasil disalin.");
});

document.querySelectorAll(".select-button").forEach((button) => {
  button.addEventListener("click", () => {
    selectedOrder = {
      category: button.dataset.category,
      item: button.dataset.item,
      price: button.dataset.price
    };

    orderDetails.innerHTML = `
      <span class="order-status">Item dipilih: ${escapeHTML(selectedOrder.category)}</span>
      <strong>${escapeHTML(selectedOrder.item)}</strong>
      <span class="order-hint">Harga: ${escapeHTML(selectedOrder.price)}</span>
    `;
    copyOrderButton.disabled = false;

    document.querySelectorAll(".select-button").forEach((itemButton) => {
      itemButton.classList.remove("is-selected");
      itemButton.textContent = "Pilih";
    });
    button.classList.add("is-selected");
    button.textContent = "Dipilih";
    showToast("Item ditambahkan ke ringkasan pesanan.");
  });
});

copyOrderButton.addEventListener("click", () => {
  if (!selectedOrder) return;

  const orderText = [
    "Pesanan Lisaaa Store",
    "Username Roblox: Lisaaa3117 (@Lisaaa3117)",
    `Kategori: ${selectedOrder.category}`,
    `Item: ${selectedOrder.item}`,
    `Harga: ${selectedOrder.price}`
  ].join("\n");

  copyText(orderText, "Detail pesanan berhasil disalin.");
});

document.getElementById("copyPaymentSteps").addEventListener("click", () => {
  const instructions = [
    "Pembayaran Lisaaa Store via QRIS",
    "1. Scan QRIS menggunakan aplikasi pembayaran yang mendukung QRIS.",
    "2. Periksa nama merchant sebelum menyelesaikan pembayaran.",
    "3. Kirim bukti pembayaran dan sebutkan pesanan (item/jumlah).",
    "4. Tunggu konfirmasi pesanan dari Lisaaa Store."
  ].join("\n");
  copyText(instructions, "Instruksi pembayaran berhasil disalin.");
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

document.getElementById("year").textContent = new Date().getFullYear();
