// ---------------- LOGIN ----------------
if (document.getElementById("loginBtn")) {
    document.getElementById("loginBtn").addEventListener("click", function () {
        const pin = document.getElementById("pinInput").value.trim();
        if (pin === "123456") {
            localStorage.setItem("saldo", "1000000"); // saldo awal
            window.location.href = "mbank.html";
        } else {
            alert("PIN salah!");
        }
    });
}

// ---------------- BANK ----------------
if (document.getElementById("saldoDisplay")) {
    let saldo = parseInt(localStorage.getItem("saldo")) || 0;

    function updateSaldo() {
        document.getElementById("saldoDisplay").textContent = saldo.toLocaleString("id-ID");
        localStorage.setItem("saldo", saldo);
    }

    document.getElementById("submitBtn").addEventListener("click", function () {
        let jumlah = parseInt(document.getElementById("amount").value) || 0;
        let pesan = "";

        if (document.getElementById("menu").value === "deposit") {
            saldo += jumlah;
            pesan = `Setoran berhasil. Saldo sekarang: Rp ${saldo.toLocaleString("id-ID")}`;
        } 
        else if (document.getElementById("menu").value === "withdraw") {
            if (jumlah <= saldo) {
                saldo -= jumlah;
                pesan = `Penarikan berhasil. Saldo sekarang: Rp ${saldo.toLocaleString("id-ID")}`;
            } else {
                pesan = "Saldo tidak cukup!";
            }
        } 
        else if (document.getElementById("menu").value === "check") {
            pesan = `Saldo Anda: Rp ${saldo.toLocaleString("id-ID")}`;
        }

        updateSaldo();
        document.getElementById("result").textContent = pesan;
    });

    updateSaldo();
}