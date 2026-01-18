    // Telegram botga yuborish
    const BOT_TOKEN = "BOT_TOKENINGIZNI_BUYERGA_QOYING";
    const CHAT_ID = "CHAT_ID_BUYERGA_QOYING";

    document.getElementById("contactForm").addEventListener("submit", function(e){
      e.preventDefault();
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      const text = `📩 Yangi murojaat!\n👤 Ism: ${name}\n📧 Email: ${email}\n💬 Xabar: ${message}`;

      fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text,
          parse_mode: "HTML"
        })
      })
      .then(res => {
        if(res.ok){
          alert("Xabaringiz yuborildi ✅");
          document.getElementById("contactForm").reset();
        } else {
          alert("Xatolik yuz berdi ❌");
        }
      })
      .catch(err => alert("Internetda muammo bor ❌"));
    });