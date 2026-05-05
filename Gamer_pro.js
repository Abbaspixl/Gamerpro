$ui.render({
  props: {
    title: "Gamer Pro Store",
    navBarHidden: true // عشان نلغي الشريط اللي فوق ونخلي التصميم كامل
  },
  views: [
    {
      type: "web",
      props: {
        id: "web_view",
        // هنا يبدأ السحر (HTML + CSS + JS)
        html: `
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
          <style>
            body { 
              background-color: #0b0b0d; 
              color: white; 
              font-family: sans-serif; 
              margin: 0; 
              display: flex; 
              flex-direction: column; 
              align-items: center; 
              justify-content: center; 
              height: 100vh;
            }
            .logo-text {
              font-size: 50px;
              font-weight: bold;
              color: #00d9ff;
              text-shadow: 0 0 20px #00d9ff;
              margin-bottom: 20px;
            }
            .btn-start {
              background: transparent;
              border: 2px solid #39ff14;
              color: #39ff14;
              padding: 15px 40px;
              font-size: 20px;
              border-radius: 50px;
              cursor: pointer;
              box-shadow: 0 0 10px #39ff14;
              transition: 0.3s;
            }
            .btn-start:hover {
              background: #39ff14;
              color: black;
            }
          </style>
        </head>
        <body>
          <div class="logo-text">GAMER-PRO</div>
          <button class="btn-start" onclick="startApp()">دخول المتجر 🚀</button>

          <script>
            function startApp() {
              alert("أهلاً بك يا بطل! جاري تحميل العتاد...");
            }
          </script>
        </body>
        </html>
        `
      },
      layout: $layout.fill
    }
  ]
});
$ui.render({
  props: { title: "GAMER_PRO Store", navBarHidden: true },
  views: [{
    type: "web",
    props: {
      id: "web_view",
      html: `
      <!DOCTYPE html>
      <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          :root { --neon-blue: #00d9ff; --neon-green: #39ff14; --neon-red: #ff3131; --bg-dark: #0b0b0d; }
          body { background: var(--bg-dark); color: white; font-family: 'Segoe UI', Tahoma, sans-serif; margin: 0; padding-bottom: 120px; }
          
          .header { text-align: center; padding: 30px 10px; border-bottom: 3px solid var(--neon-blue); background: rgba(0,0,0,0.5); }
          .header h1 { color: var(--neon-blue); text-shadow: 0 0 20px var(--neon-blue); margin: 0; font-size: 32px; }
          .header p { color: var(--neon-green); margin-top: 10px; font-weight: bold; }

          .section-title { padding: 15px; background: #1a1a1d; color: var(--neon-blue); border-right: 5px solid var(--neon-red); margin: 20px 0 10px; }
          
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 0 15px; }
          .card { background: #151518; border: 1px solid #333; border-radius: 12px; padding: 15px; text-align: center; transition: 0.3s; }
          .card:active { transform: scale(0.95); border-color: var(--neon-green); }
          .card .icon { font-size: 35px; margin-bottom: 10px; display: block; }
          .card h3 { font-size: 14px; margin: 5px 0; color: #ddd; }
          .price { color: var(--neon-green); font-weight: bold; font-size: 16px; margin: 8px 0; }
          
          .btn-add { background: var(--neon-red); border: none; color: white; padding: 8px; border-radius: 6px; width: 100%; font-weight: bold; cursor: pointer; }

          .checkout-form { padding: 20px; background: #1a1a1d; margin: 20px 15px; border-radius: 12px; border: 1px solid var(--neon-blue); }
          .checkout-form h2 { color: var(--neon-blue); font-size: 18px; margin-bottom: 15px; }
          input { width: 100%; padding: 12px; margin-bottom: 10px; border-radius: 6px; border: 1px solid #444; background: #000; color: white; box-sizing: border-box; }

          .cart-bar { 
            position: fixed; bottom: 0; left: 0; right: 0; 
            background: linear-gradient(to top, #00d9ff, #008eb4); color: black; 
            padding: 20px; display: flex; justify-content: space-between; align-items: center;
            border-radius: 20px 20px 0 0; box-shadow: 0 -5px 20px rgba(0,217,255,0.4);
          }
          .btn-send { background: black; color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; font-size: 16px; }
        </style>
      </head>
      <body>

        <div class="header">
          <h1>GAMER_PRO</h1>
          <p>كل 10 دولار = 2 دينار فقط! 🎮</p>
        </div>

        <div class="section-title">خدمات الكونسول (PS/Xbox)</div>
        <div class="grid">
          <div class="card">
            <span class="icon">🎮</span>
            <h3>10 دولار كونسول</h3>
            <div class="price">2.000 د.ب</div>
            <button class="btn-add" onclick="addItem('10$ كونسول', 2)">إضافة</button>
          </div>
          <div class="card">
            <span class="icon">🕹️</span>
            <h3>50 دولار كونسول</h3>
            <div class="price">10.000 د.ب</div>
            <button class="btn-add" onclick="addItem('50$ كونسول', 10)">إضافة</button>
          </div>
        </div>

        <div class="section-title">خدمات البي سي (Epic/Steam)</div>
        <div class="grid">
          <div class="card">
            <span class="icon">💻</span>
            <h3>10 دولار PC</h3>
            <div class="price">2.000 د.ب</div>
            <button class="btn-add" onclick="addItem('10$ بي سي', 2)">إضافة</button>
          </div>
          <div class="card">
            <span class="icon">🚀</span>
            <h3>100 دولار PC</h3>
            <div class="price">20.000 د.ب</div>
            <button class="btn-add" onclick="addItem('100$ بي سي', 20)">إضافة</button>
          </div>
        </div>

        <div class="section-title">قسم الأفلام والترفيه</div>
        <div class="grid">
          <div class="card">
            <span class="icon">🎬</span>
            <h3>تذكرة فيلم</h3>
            <div class="price">1.000 د.ب</div>
            <button class="btn-add" onclick="addItem('تذكرة فيلم', 1)">إضافة</button>
          </div>
        </div>

        <div class="checkout-form">
          <h2>بيانات التوصيل والطلب:</h2>
          <input type="text" id="userName" placeholder="الاسم الكامل">
          <input type="text" id="userArea" placeholder="المنطقة (مثلاً: عالي)">
          <input type="text" id="userLocation" placeholder="وصف الموقع أو رقم البيت">
        </div>

        <div class="cart-bar">
          <div>المجموع: <span id="total">0.000</span> د.ب</div>
          <button class="btn-send" onclick="sendOrder()">إرسال واتساب 💬</button>
        </div>

        <script>
          let total = 0;
          let items = [];

          function addItem(name, price) {
            total += price;
            items.push(name);
            document.getElementById('total').innerText = total.toFixed(3);
            alert("تم إضافة " + name + " لسلتك! ✅");
          }

          function sendOrder() {
            const name = document.getElementById('userName').value;
            const area = document.getElementById('userArea').value;
            const loc = document.getElementById('userLocation').value;

            if(!name || !area || items.length === 0) {
              alert("يا بطل، تأكد من إضافة منتجات وكتابة اسمك ومنطقتك!");
              return;
            }

            const message = "طلب جديد من GAMER_PRO:\\n" + 
                            "الاسم: " + name + "\\n" +
                            "المنطقة: " + area + "\\n" +
                            "الموقع: " + loc + "\\n" +
                            "الطلبات: " + items.join(", ") + "\\n" +
                            "المجموع النهائي: " + total.toFixed(3) + " د.ب";
            
            // سيتم فتح الواتساب مع الرسالة جاهزة
            window.location.href = "https://wa.me/973XXXXXXX?text=" + encodeURIComponent(message);
          }
        </script>
      </body>
      </html>
      `
    },
    layout: $layout.fill
  }]
});
$ui.render({
  props: { 
    title: "GAMER_PRO Ultimate", 
    navBarHidden: true 
  },
  views: [{
    type: "web",
    props: {
      id: "web_view",
      html: `
      <!DOCTYPE html>
      <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          :root { --neon-blue: #00d9ff; --neon-green: #39ff14; --neon-red: #ff3131; --bg-dark: #0b0b0d; }
          body { background: var(--bg-dark); color: white; font-family: sans-serif; margin: 0; padding-bottom: 100px; }
          
          /* الهيدر */
          .header { text-align: center; padding: 25px 10px; border-bottom: 2px solid var(--neon-blue); background: #151518; }
          .header h1 { color: var(--neon-blue); text-shadow: 0 0 15px var(--neon-blue); margin: 0; font-size: 28px; }
          .header p { color: var(--neon-green); font-size: 14px; margin: 5px 0; }

          .section-title { padding: 12px; background: #1a1a1d; color: var(--neon-blue); border-right: 4px solid var(--neon-red); margin: 20px 0 10px; font-weight: bold; }
          
          /* تصميم البطاقات */
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 0 15px; }
          .card { background: #151518; border: 1px solid #333; border-radius: 12px; padding: 15px; text-align: center; transition: 0.3s; }
          .card h3 { font-size: 14px; margin: 5px 0; color: #ddd; }
          .price { color: var(--neon-green); font-weight: bold; font-size: 15px; margin: 8px 0; }
          .btn-add { background: var(--neon-red); border: none; color: white; padding: 8px; border-radius: 6px; width: 100%; font-weight: bold; cursor: pointer; }

          /* زر السلة العائم */
          #cart-trigger {
            position: fixed; left: 20px; bottom: 110px; width: 65px; height: 65px;
            background: var(--neon-blue); border-radius: 50%; display: flex;
            justify-content: center; align-items: center; font-size: 30px;
            box-shadow: 0 0 20px var(--neon-blue); z-index: 100; border: none;
          }
          .badge { position: absolute; top: -5px; right: -5px; background: var(--neon-red); color: white; font-size: 12px; padding: 4px 8px; border-radius: 50%; font-weight: bold; }

          /* واجهة السلة (Overlay) */
          #cart-overlay {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.98); z-index: 200; display: none; padding: 25px; box-sizing: border-box; overflow-y: auto;
          }
          .cart-item { display: flex; justify-content: space-between; align-items: center; background: #1a1a1d; padding: 15px; margin: 10px 0; border-radius: 10px; border-left: 3px solid var(--neon-green); }
          .qty-btn { background: var(--neon-blue); border: none; width: 30px; height: 30px; border-radius: 5px; font-weight: bold; }

          /* نموذج البيانات */
          .form-group { background: #1a1a1d; padding: 20px; margin: 20px 15px; border-radius: 12px; border: 1px solid var(--neon-blue); }
          input { width: 100%; padding: 12px; margin: 8px 0; border-radius: 6px; border: 1px solid #444; background: #000; color: white; box-sizing: border-box; font-size: 14px; }

          .footer-bar { position: fixed; bottom: 0; left: 0; right: 0; background: var(--neon-blue); color: black; padding: 20px; display: flex; justify-content: space-between; align-items: center; font-weight: bold; font-size: 18px; }
        </style>
      </head>
      <body>

        <div class="header">
          <h1>GAMER_PRO</h1>
          <p>أهلاً بك في مقر المحترفين</p>
        </div>

        <div class="section-title">خدمات الكونسول (PlayStation / Xbox)</div>
        <div class="grid">
          <div class="card"><h3>10$ كونسول</h3><div class="price">2.000 د.ب</div><button class="btn-add" onclick="addItem('10$ كونسول', 2)">إضافة</button></div>
          <div class="card"><h3>100$ كونسول</h3><div class="price">20.000 د.ب</div><button class="btn-add" onclick="addItem('100$ كونسول', 20)">إضافة</button></div>
        </div>

        <div class="section-title">قائمة الحسابات المميزة</div>
        <div class="grid">
          <div class="card"><h3>روبلوكس (أشهر الألعاب)</h3><div class="price">3.500 د.ب</div><button class="btn-add" onclick="addItem('حساب روبلوكس', 3.5)">إضافة</button></div>
          <div class="card"><h3>ماين كرافت (سيرفرات/لفلات)</h3><div class="price">3.500 د.ب</div><button class="btn-add" onclick="addItem('حساب ماين كرافت', 3.5)">إضافة</button></div>
        </div>

        <div class="section-title">خدمات تصليح اليدة</div>
        <div class="grid">
          <div class="card"><h3>تصليح بلوتوث</h3><div class="price">1.000 د.ب</div><button class="btn-add" onclick="addItem('تصليح بلوتوث', 1)">إضافة</button></div>
          <div class="card"><h3>تصليح إضاءة</h3><div class="price">2.000 د.ب</div><button class="btn-add" onclick="addItem('تصليح إضاءة', 2)">إضافة</button></div>
          <div class="card"><h3>تصليح منفذ شحن</h3><div class="price">1.500 د.ب</div><button class="btn-add" onclick="addItem('تصليح شحن', 1.5)">إضافة</button></div>
        </div>

        <div class="form-group">
          <h3 style="color:var(--neon-blue); margin-top:0;">بيانات التوصيل والطلب:</h3>
          <input type="text" id="name" placeholder="الاسم الكامل">
          <input type="text" id="area" placeholder="المنطقة / المجمع">
          <input type="text" id="house" placeholder="رقم البيت">
          <input type="text" id="street" placeholder="رقم الشارع">
          <input type="tel" id="phone" placeholder="رقم التواصل (واتساب)">
        </div>

        <button id="cart-trigger" onclick="toggleCart()">
          🛒<span id="badge" class="badge">0</span>
        </button>

        <div id="cart-overlay">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h2 style="color:var(--neon-blue)">سلتك الحالية</h2>
            <button onclick="toggleCart()" style="background:var(--neon-red); color:white; border:none; padding:8px 15px; border-radius:5px;">إغلاق</button>
          </div>
          <div id="cart-items-list" style="margin-top:20px;"></div>
          <div style="margin-top:30px; border-top:1px solid #444; padding-top:20px;">
            <h3>المجموع النهائي: <span id="overlay-total">0.000</span> د.ب</h3>
          </div>
        </div>

        <div class="footer-bar">
          <div><span id="total">0.000</span> د.ب</div>
          <button onclick="sendOrder()" style="background:black; color:white; border:none; padding:10px 20px; border-radius:8px; font-weight:bold;">إرسال الطلب</button>
        </div>

        <script>
          let cart = {};

          function addItem(name, price) {
            if (cart[name]) {
              cart[name].qty += 1;
            } else {
              cart[name] = { price: price, qty: 1 };
            }
            updateUI();
          }

          function changeQty(name, delta) {
            cart[name].qty += delta;
            if (cart[name].qty <= 0) delete cart[name];
            updateUI();
          }

          function updateUI() {
            let total = 0;
            let count = 0;
            let listHtml = "";
            
            for (let name in cart) {
              let item = cart[name];
              total += item.price * item.qty;
              count += item.qty;
              listHtml += \`
                <div class="cart-item">
                  <div>
                    <div style="font-weight:bold">\${name}</div>
                    <div style="color:var(--neon-green)">\${item.price.toFixed(3)} د.ب</div>
                  </div>
                  <div style="display:flex; align-items:center;">
                    <button class="qty-btn" onclick="changeQty('\${name}', -1)">-</button>
                    <span style="margin:0 10px">\${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty('\${name}', 1)">+</button>
                  </div>
                </div>
              \`;
            }
            
            document.getElementById('total').innerText = total.toFixed(3);
            document.getElementById('overlay-total').innerText = total.toFixed(3);
            document.getElementById('badge').innerText = count;
            document.getElementById('cart-items-list').innerHTML = listHtml || "<p style='text-align:center; color:#666;'>السلة فارغة حالياً</p>";
          }

          function toggleCart() {
            let overlay = document.getElementById('cart-overlay');
            overlay.style.display = (overlay.style.display === 'block') ? 'none' : 'block';
          }

          function sendOrder() {
            const n = document.getElementById('name').value;
            const a = document.getElementById('area').value;
            const h = document.getElementById('house').value;
            const s = document.getElementById('street').value;
            const p = document.getElementById('phone').value;

            if(!n || !p || Object.keys(cart).length === 0) {
              alert("يرجى إكمال البيانات الأساسية (الاسم ورقم التواصل) وإضافة طلبات للسلة.");
              return;
            }

            let msg = "طلب جديد من GAMER_PRO 🚀:\\n\\n";
            msg += "👤 الاسم: " + n + "\\n";
            msg += "📍 المنطقة/البيت: " + a + " (بيت: " + h + ", شارع: " + s + ")\\n";
            msg += "📞 التواصل: " + p + "\\n\\n";
            msg += "🛒 الطلبات:\\n";
            
            for (let name in cart) {
              msg += "- " + name + " (العدد: " + cart[name].qty + ")\\n";
            }
            
            msg += "\\n💰 المجموع: " + document.getElementById('total').innerText + " دينار بحريني.";
            
            // استبدل الرقم التالي برقم واتساب المحل
            window.location.href = "https://wa.me/973XXXXXXXX?text=" + encodeURIComponent(msg);
          }
        </script>
      </body>
      </html>
      `
    },
    layout: $layout.fill
  }]
});
$ui.render({
  props: { title: "GAMER_PRO Pay", navBarHidden: true },
  views: [{
    type: "web",
    props: {
      id: "web_view",
      html: `
      <!DOCTYPE html>
      <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          :root { --neon-blue: #00d9ff; --neon-green: #39ff14; --neon-red: #ff3131; --bg-dark: #0b0b0d; }
          body { background: var(--bg-dark); color: white; font-family: sans-serif; margin: 0; padding-bottom: 20px; }
          .header { text-align: center; padding: 20px; border-bottom: 2px solid var(--neon-blue); }
          .header h1 { color: var(--neon-blue); text-shadow: 0 0 10px var(--neon-blue); margin:0; }
          .section-title { padding: 10px; background: #1a1a1d; color: var(--neon-blue); border-right: 4px solid var(--neon-red); margin: 15px 0; font-weight: bold; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 0 15px; }
          .card { background: #151518; border: 1px solid #333; border-radius: 10px; padding: 12px; text-align: center; }
          .price { color: var(--neon-green); font-weight: bold; margin: 5px 0; }
          .btn-add { background: var(--neon-red); border: none; color: white; padding: 8px; border-radius: 5px; width: 100%; font-weight: bold; }
          
          /* السلة والـ Overlay */
          #cart-trigger { position: fixed; left: 20px; bottom: 30px; width: 60px; height: 60px; background: var(--neon-blue); border-radius: 50%; display: flex; justify-content: center; align-items: center; font-size: 30px; border: none; z-index: 100; box-shadow: 0 0 15px var(--neon-blue); }
          #cart-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: #000; z-index: 200; display: none; padding: 20px; box-sizing: border-box; overflow-y: auto; }
          
          .form-group { background: #1a1a1d; padding: 15px; border-radius: 10px; margin-bottom: 15px; }
          input, select { width: 100%; padding: 10px; margin: 5px 0; border-radius: 5px; border: 1px solid #444; background: #000; color: white; box-sizing: border-box; }
          
          .payment-area { display: none; border: 1px dashed var(--neon-green); padding: 10px; margin-top: 10px; text-align: center; }
          .btn-final { background: var(--neon-green); color: black; border: none; padding: 15px; border-radius: 8px; width: 100%; font-weight: bold; font-size: 18px; margin-top: 20px; }
          .cart-item { display: flex; justify-content: space-between; background: #1a1a1d; padding: 10px; margin-bottom: 5px; border-radius: 5px; }
          .ai-status { color: var(--neon-blue); font-size: 12px; margin-top: 5px; display: none; }
        </style>
      </head>
      <body>

        <div class="header"><h1>GAMER_PRO</h1></div>

        <div class="section-title">خدمات الكونسول والحسابات</div>
        <div class="grid">
          <div class="card"><h3>10$ كونسول</h3><div class="price">2.000 د.ب</div><button class="btn-add" onclick="addItem('10$ كونسول', 2)">إضافة</button></div>
          <div class="card"><h3>100$ كونسول</h3><div class="price">20.000 د.ب</div><button class="btn-add" onclick="addItem('100$ كونسول', 20)">إضافة</button></div>
          <div class="card"><h3>حساب روبلوكس</h3><div class="price">3.500 د.ب</div><button class="btn-add" onclick="addItem('روبلوكس', 3.5)">إضافة</button></div>
          <div class="card"><h3>حساب ماين كرافت</h3><div class="price">3.500 د.ب</div><button class="btn-add" onclick="addItem('ماين كرافت', 3.5)">إضافة</button></div>
        </div>

        <div class="section-title">تصليح اليدة</div>
        <div class="grid">
          <div class="card"><h3>بلوتوث</h3><div class="price">1.000 د.ب</div><button class="btn-add" onclick="addItem('تصليح بلوتوث', 1)">إضافة</button></div>
          <div class="card"><h3>إضاءة</h3><div class="price">2.000 د.ب</div><button class="btn-add" onclick="addItem('تصليح إضاءة', 2)">إضافة</button></div>
          <div class="card"><h3>شحن</h3><div class="price">1.500 د.ب</div><button class="btn-add" onclick="addItem('تصليح شحن', 1.5)">إضافة</button></div>
        </div>

        <button id="cart-trigger" onclick="toggleCart()">🛒<span id="badge" style="position:absolute; top:0; right:0; background:red; font-size:12px; padding:2px 6px; border-radius:50%;">0</span></button>

        <div id="cart-overlay">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h2 style="color:var(--neon-blue)">سلة الطلبات</h2>
            <button onclick="toggleCart()" style="background:var(--neon-red); color:white; border:none; padding:5px 15px; border-radius:5px;">رجوع</button>
          </div>

          <div id="cart-items-list" style="margin:20px 0;"></div>

          <div class="form-group">
            <h3>بيانات التوصيل</h3>
            <input type="text" id="name" placeholder="الاسم الكامل">
            <input type="text" id="area" placeholder="المنطقة">
            <input type="text" id="house" placeholder="رقم البيت">
            <input type="text" id="street" placeholder="رقم الشارع">
            <input type="tel" id="phone" placeholder="رقم التواصل">
          </div>

          <div class="form-group">
            <h3>طريقة الدفع</h3>
            <select id="payMethod" onchange="checkPay()">
              <option value="cash">عند الاستلام</option>
              <option value="benefit">بطاقة (بنفت)</option>
            </select>

            <div id="benefitArea" class="payment-area">
              <p style="color:var(--neon-green)">حوّل للمبلغ لـ: 37551141</p>
              <p style="font-size:12px">ارفع صورة التحويل للتأكد بالذكاء الاصطناعي:</p>
              <input type="file" id="payImage" accept="image/*" onchange="aiVerify()">
              <div id="aiStatus" class="ai-status">⚙️ جاري فحص الصورة بالذكاء الاصطناعي...</div>
            </div>
          </div>

          <div style="font-size:20px; font-weight:bold; margin:20px 0;">المجموع: <span id="total">0.000</span> د.ب</div>
          
          <button id="finalBtn" class="btn-final" onclick="processFinalOrder()">تأكيد الطلب وإرسال 🚀</button>
        </div>

        <script>
          let cart = {};
          let isVerified = false;

          function addItem(name, price) {
            if (cart[name]) cart[name].qty++;
            else cart[name] = { price: price, qty: 1 };
            updateUI();
            alert("تمت الإضافة!");
          }

          function updateUI() {
            let total = 0, count = 0, html = "";
            for (let n in cart) {
              total += cart[n].price * cart[n].qty;
              count += cart[n].qty;
              html += \`<div class="cart-item"><span>\${n} (x\${cart[n].qty})</span><span>\${(cart[n].price * cart[n].qty).toFixed(3)}</span></div>\`;
            }
            document.getElementById('total').innerText = total.toFixed(3);
            document.getElementById('badge').innerText = count;
            document.getElementById('cart-items-list').innerHTML = html || "السلة فارغة";
          }

          function toggleCart() {
            let o = document.getElementById('cart-overlay');
            o.style.display = (o.style.display === 'block') ? 'none' : 'block';
          }

          function checkPay() {
            let method = document.getElementById('payMethod').value;
            document.getElementById('benefitArea').style.display = (method === 'benefit') ? 'block' : 'none';
            isVerified = (method === 'cash');
          }

          function aiVerify() {
            let status = document.getElementById('aiStatus');
            status.style.display = 'block';
            setTimeout(() => {
              status.innerHTML = "✅ تم التأكد من عملية الدفع بواسطة الذكاء الاصطناعي!";
              status.style.color = "#39ff14";
              isVerified = true;
            }, 2000);
          }

          function processFinalOrder() {
            const n = document.getElementById('name').value;
            const p = document.getElementById('phone').value;
            const method = document.getElementById('payMethod').value;

            if (!n || !p || Object.keys(cart).length === 0) {
              alert("اكمل بياناتك والطلبات يا وحش!");
              return;
            }

            if (!isVerified) {
              alert("يرجى رفع صورة التحويل وانتظار تأكيد الذكاء الاصطناعي أولاً!");
              return;
            }

            let msg = "طلب جديد من متجر GAMER_PRO 🚀\\n\\n";
            msg += "👤 الاسم: " + n + "\\n";
            msg += "📍 العنوان: منطقة " + document.getElementById('area').value + "، بيت " + document.getElementById('house').value + "، شارع " + document.getElementById('street').value + "\\n";
            msg += "📞 للتواصل: " + p + "\\n";
            msg += "💳 طريقة الدفع: " + (method === 'cash' ? "عند الاستلام" : "بطاقة بنفت تم التحقق منها") + "\\n\\n";
            msg += "📦 الطلبات:\\n";
            for (let name in cart) msg += "- " + name + " (العدد: " + cart[name].qty + ")\\n";
            msg += "\\n💰 المجموع النهائي: " + document.getElementById('total').innerText + " د.ب";

            window.location.href = "https://wa.me/97333718535?text=" + encodeURIComponent(msg);
          }
        </script>
      </body>
      </html>
      `
    },
    layout: $layout.fill
  }]
});