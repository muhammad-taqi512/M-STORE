/* ============================================================
   @taqi — 3D Model Studio Channel
   Self-contained: injects fonts, styles, HTML
   Upload to GitHub → get jsDelivr link → add to channels.json
   ============================================================ */
(function () {
  'use strict';

  const root = document.getElementById('channel-root');
  if (!root) {
    console.error('[Taqi Channel] #channel-root not found');
    return;
  }

  /* ---------- 1. Inject Fonts ---------- */
  if (!document.getElementById('tq-fonts')) {
    const l = document.createElement('link');
    l.id = 'tq-fonts';
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap';
    document.head.appendChild(l);
  }

  /* ---------- 2. Inject Styles ---------- */
  if (!document.getElementById('tq-styles')) {
    const s = document.createElement('style');
    s.id = 'tq-styles';
    s.textContent = `
      .tq-root {
        min-height: 100vh;
        background: radial-gradient(circle at 15% 0%, rgba(0,224,255,.08), transparent 45%),
                    radial-gradient(circle at 85% 90%, rgba(168,85,247,.1), transparent 45%),
                    #06060b;
        color: #eceaf6;
        font-family: 'Space Grotesk', system-ui, sans-serif;
        padding: 90px 20px 60px;
        position: relative;
      }
      .tq-root * { box-sizing: border-box; }
      .tq-root a { text-decoration: none; color: inherit; }
      .tq-container { max-width: 1100px; margin: 0 auto; }

      /* Hero */
      .tq-hero { text-align: center; padding: 20px 0 40px; }
      .tq-badge {
        display: inline-flex; align-items: center; gap: 8px;
        padding: 8px 18px; border-radius: 100px;
        font-size: .82rem; font-weight: 600;
        border: 1px solid rgba(255,255,255,.1);
        background: rgba(255,255,255,.045); color: #cfcbe8;
        margin-bottom: 26px;
        animation: tqPulse 2.6s ease-in-out infinite;
      }
      .tq-dot {
        width: 8px; height: 8px; border-radius: 50%;
        background: #26ff9c; box-shadow: 0 0 12px #26ff9c;
      }
      @keyframes tqPulse {
        50% { border-color: rgba(0,224,255,.5); box-shadow: 0 0 26px -6px rgba(0,224,255,.6); }
      }
      .tq-hero h1 {
        font-size: clamp(2.4rem, 6.5vw, 4.8rem);
        font-weight: 700; line-height: 1.05;
        letter-spacing: -2.2px; margin-bottom: 20px;
      }
      .tq-grad {
        background: linear-gradient(120deg, #00e0ff, #a855f7, #ff2d75);
        -webkit-background-clip: text; background-clip: text; color: transparent;
        background-size: 200% auto; animation: tqShine 6s linear infinite;
      }
      @keyframes tqShine { to { background-position: 200% center; } }
      .tq-sub {
        max-width: 640px; margin: 0 auto 32px;
        color: #9a97b5; font-family: 'Inter', sans-serif;
        font-size: 1.05rem; line-height: 1.7;
      }
      .tq-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
      .tq-btn {
        display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        padding: 14px 30px; border-radius: 100px;
        font-weight: 600; font-size: .94rem;
        font-family: inherit; border: 1px solid transparent;
        cursor: pointer; white-space: nowrap;
        transition: transform .25s, box-shadow .25s, background .25s, border-color .25s;
      }
      .tq-btn-primary {
        background: linear-gradient(135deg, #00e0ff, #a855f7);
        color: #05050a;
        box-shadow: 0 12px 30px -14px rgba(0,224,255,.9);
      }
      .tq-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 20px 40px -14px rgba(168,85,247,.9); }
      .tq-btn-ghost {
        background: rgba(255,255,255,.05);
        border-color: rgba(255,255,255,.12);
        color: #eceaf6;
      }
      .tq-btn-ghost:hover { transform: translateY(-3px); border-color: rgba(0,224,255,.55); background: rgba(0,224,255,.07); }

      /* Stats */
      .tq-stats {
        display: flex; justify-content: center; gap: clamp(24px, 6vw, 60px);
        margin-top: 56px; flex-wrap: wrap;
      }
      .tq-stats > div { text-align: center; }
      .tq-stats b {
        display: block; font-size: 1.7rem; font-weight: 700;
        letter-spacing: -1px;
        background: linear-gradient(135deg, #00e0ff, #a855f7);
        -webkit-background-clip: text; background-clip: text; color: transparent;
      }
      .tq-stats small {
        color: #9a97b5; font-size: .72rem; letter-spacing: 1.4px;
        text-transform: uppercase; font-family: 'Inter', sans-serif;
      }

      /* Sections */
      .tq-section { padding: 60px 0; }
      .tq-head { text-align: center; margin-bottom: 44px; }
      .tq-tag {
        font-size: .76rem; letter-spacing: 3px; text-transform: uppercase;
        color: #00e0ff; font-weight: 600; display: block; margin-bottom: 12px;
      }
      .tq-head h2 {
        font-size: clamp(1.9rem, 4vw, 2.7rem);
        letter-spacing: -1.4px; font-weight: 700; line-height: 1.15;
      }
      .tq-head h2 em {
        font-style: normal;
        background: linear-gradient(120deg, #00e0ff, #a855f7);
        -webkit-background-clip: text; background-clip: text; color: transparent;
      }
      .tq-head p { color: #9a97b5; margin-top: 12px; font-family: 'Inter', sans-serif; font-size: .95rem; }

      /* Features */
      .tq-features {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 18px;
      }
      .tq-feature {
        padding: 24px; border-radius: 18px;
        border: 1px solid rgba(255,255,255,.09);
        background: linear-gradient(160deg, rgba(255,255,255,.055), rgba(255,255,255,.015));
        transition: transform .3s, border-color .3s;
      }
      .tq-feature:hover { transform: translateY(-4px); border-color: rgba(0,224,255,.4); }
      .tq-icon {
        width: 46px; height: 46px; border-radius: 13px;
        display: grid; place-items: center; font-size: 1.35rem;
        background: linear-gradient(135deg, rgba(0,224,255,.16), rgba(168,85,247,.16));
        border: 1px solid rgba(0,224,255,.3);
        margin-bottom: 14px;
      }
      .tq-feature h4 { font-size: 1rem; font-weight: 600; margin-bottom: 8px; letter-spacing: -.3px; }
      .tq-feature p { color: #9a97b5; font-size: .86rem; line-height: 1.6; font-family: 'Inter', sans-serif; }

      /* Pricing */
      .tq-pricing {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 18px;
      }
      .tq-price-card {
        position: relative; padding: 26px 22px;
        border-radius: 20px;
        border: 1px solid rgba(255,255,255,.09);
        background: linear-gradient(160deg, rgba(255,255,255,.05), rgba(255,255,255,.015));
        display: flex; flex-direction: column;
        transition: transform .35s, border-color .35s, box-shadow .35s;
      }
      .tq-price-card:hover {
        transform: translateY(-8px);
        border-color: rgba(0,224,255,.45);
        box-shadow: 0 30px 70px -34px rgba(0,224,255,.55);
      }
      .tq-price-card.featured {
        border-color: rgba(168,85,247,.5);
        background:
          radial-gradient(circle at 12% 0%, rgba(0,224,255,.14), transparent 45%),
          radial-gradient(circle at 88% 100%, rgba(255,45,117,.14), transparent 45%),
          linear-gradient(160deg, rgba(255,255,255,.06), rgba(255,255,255,.015));
      }
      .tq-price-card.featured::before {
        content: 'POPULAR';
        position: absolute; top: -10px; right: 16px;
        padding: 4px 12px; border-radius: 100px;
        font-size: .65rem; font-weight: 800; letter-spacing: 1px;
        background: linear-gradient(135deg, #00e0ff, #a855f7);
        color: #05050a;
      }
      .tq-tier-name {
        font-size: .78rem; letter-spacing: 2px; text-transform: uppercase;
        color: #00e0ff; font-weight: 700; margin-bottom: 8px;
      }
      .tq-price {
        font-size: 2rem; font-weight: 700; letter-spacing: -1.5px;
        margin-bottom: 4px;
        background: linear-gradient(135deg, #fff, #b8b2e0);
        -webkit-background-clip: text; background-clip: text; color: transparent;
      }
      .tq-price small {
        font-size: .8rem; color: #6d6a85; font-weight: 500;
        letter-spacing: 0; -webkit-text-fill-color: #6d6a85;
      }
      .tq-price-desc {
        color: #9a97b5; font-size: .82rem; line-height: 1.5;
        font-family: 'Inter', sans-serif;
        padding-bottom: 18px; margin-bottom: 18px;
        border-bottom: 1px solid rgba(255,255,255,.08);
      }
      .tq-price-features {
        list-style: none; padding: 0; margin: 0 0 22px;
        flex: 1;
      }
      .tq-price-features li {
        font-size: .85rem; color: #cfcbe8; padding: 6px 0 6px 22px;
        position: relative; font-family: 'Inter', sans-serif;
        line-height: 1.4;
      }
      .tq-price-features li::before {
        content: '✓'; position: absolute; left: 0; top: 6px;
        color: #26ff9c; font-weight: 700; font-size: .85rem;
      }
      .tq-price-card .tq-btn { width: 100%; padding: 12px 20px; font-size: .85rem; }

      /* Samples */
      .tq-samples {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 18px;
      }
      .tq-sample {
        border-radius: 20px; overflow: hidden;
        border: 1px solid rgba(255,255,255,.09);
        background: rgba(255,255,255,.03);
        transition: transform .35s, border-color .35s;
        display: block;
      }
      .tq-sample:hover { transform: translateY(-6px); border-color: rgba(0,224,255,.4); }
      .tq-sample-preview {
        aspect-ratio: 16/10;
        background: radial-gradient(circle at 50% 45%, rgba(0,224,255,.15), rgba(6,6,11,.9) 70%);
        display: grid; place-items: center;
        position: relative; overflow: hidden;
      }
      .tq-sample-preview img {
        max-width: 80%; max-height: 80%; object-fit: contain;
        filter: drop-shadow(0 20px 30px rgba(0,0,0,.7));
        transition: transform .5s;
      }
      .tq-sample:hover .tq-sample-preview img { transform: scale(1.08) rotate(-2deg); }
      .tq-sample-body { padding: 18px 20px; }
      .tq-sample-body h4 { font-size: 1.02rem; font-weight: 600; margin-bottom: 4px; }
      .tq-sample-body p { color: #9a97b5; font-size: .82rem; font-family: 'Inter', sans-serif; }
      .tq-sample-body span {
        display: inline-block; margin-top: 10px;
        font-size: .78rem; color: #00e0ff; font-weight: 600;
      }

      /* CTA Box */
      .tq-cta-box {
        position: relative; overflow: hidden;
        border-radius: 26px;
        border: 1px solid rgba(168,85,247,.35);
        background:
          radial-gradient(circle at 12% 20%, rgba(0,224,255,.16), transparent 45%),
          radial-gradient(circle at 88% 80%, rgba(255,45,117,.16), transparent 45%),
          linear-gradient(160deg, rgba(255,255,255,.06), rgba(255,255,255,.015));
        padding: clamp(36px, 6vw, 60px);
        text-align: center;
      }
      .tq-cta-box h2 {
        font-size: clamp(1.8rem, 4vw, 2.6rem);
        letter-spacing: -1.4px; line-height: 1.15; margin-bottom: 14px;
      }
      .tq-cta-box h2 em {
        font-style: normal;
        background: linear-gradient(120deg, #00e0ff, #ff2d75);
        -webkit-background-clip: text; background-clip: text; color: transparent;
      }
      .tq-cta-box p {
        color: #9a97b5; max-width: 540px; margin: 0 auto 28px;
        font-family: 'Inter', sans-serif; font-size: .96rem; line-height: 1.7;
      }

      /* Footer */
      .tq-footer {
        text-align: center; padding: 40px 20px 10px;
        color: #6d6a85; font-size: .8rem;
        font-family: 'Inter', sans-serif;
        border-top: 1px solid rgba(255,255,255,.06);
        margin-top: 40px;
      }
      .tq-footer b {
        background: linear-gradient(120deg, #00e0ff, #a855f7);
        -webkit-background-clip: text; background-clip: text; color: transparent;
        font-weight: 700;
      }

      @media (max-width: 560px) {
        .tq-root { padding: 80px 16px 40px; }
        .tq-hero h1 { letter-spacing: -1.4px; }
        .tq-pricing { grid-template-columns: 1fr; }
        .tq-btn { padding: 12px 22px; font-size: .88rem; }
      }
    `;
    document.head.appendChild(s);
  }

  /* ---------- 3. Build HTML ---------- */
  root.innerHTML = `
    <div class="tq-root">
      <div class="tq-container">

        <!-- HERO -->
        <section class="tq-hero">
          <div class="tq-badge">
            <span class="tq-dot"></span>
            3D Model Expert — @taqi
          </div>
          <h1>Premium <span class="tq-grad">3D Models</span><br>for Your Products</h1>
          <p class="tq-sub">
            Apne products ko next level pe le jao — photorealistic 3D models jo customer ko online hi real feel dein. AR, WebXR, aur e-commerce ready. Starting sirf PKR 1,000 se.
          </p>
          <div class="tq-actions">
            <a href="https://mustjab-king-lyra.hf.space/" target="_blank" rel="noopener" class="tq-btn tq-btn-primary">Order Now →</a>
            <a href="#tq-pricing" class="tq-btn tq-btn-ghost">View Pricing</a>
          </div>

          <div class="tq-stats">
            <div><b>50+</b><small>Models Delivered</small></div>
            <div><b>4.9★</b><small>Rating</small></div>
            <div><b>24h</b><small>Response Time</small></div>
            <div><b>1–5K</b><small>PKR Range</small></div>
          </div>
        </section>

        <!-- FEATURES -->
        <section class="tq-section">
          <div class="tq-head">
            <span class="tq-tag">Why Choose Me</span>
            <h2>What You <em>Get</em></h2>
          </div>
          <div class="tq-features">
            <div class="tq-feature">
              <div class="tq-icon">🎨</div>
              <h4>Realistic PBR</h4>
              <p>Photorealistic materials — leather, metal, plastic, glass. Har detail perfection tak.</p>
            </div>
            <div class="tq-feature">
              <div class="tq-icon">📱</div>
              <h4>AR & WebXR</h4>
              <p>Customer apne phone pe product ko ghar mein rakh ke dekh sakta hai. iOS + Android.</p>
            </div>
            <div class="tq-feature">
              <div class="tq-icon">⚡</div>
              <h4>Web Optimized</h4>
              <p>Fast loading .glb / .gltf files — kisi bhi website pe smooth chalenge.</p>
            </div>
            <div class="tq-feature">
              <div class="tq-icon">🔄</div>
              <h4>Free Revisions</h4>
              <p>Jab tak aap satisfied na ho — free revisions. Perfect delivery guaranteed.</p>
            </div>
          </div>
        </section>

        <!-- PRICING -->
        <section class="tq-section" id="tq-pricing">
          <div class="tq-head">
            <span class="tq-tag">Pricing</span>
            <h2>Simple, <em>Transparent</em></h2>
            <p>PKR 1,000 se 5,000 tak — apne product ki zaroorat ke hisaab se choose karo.</p>
          </div>
          <div class="tq-pricing">

            <!-- TIER 1 -->
            <div class="tq-price-card">
              <div class="tq-tier-name">Starter</div>
              <div class="tq-price">PKR 1,000<small> / model</small></div>
              <div class="tq-price-desc">Basic 3D model — perfect for simple products & quick previews.</div>
              <ul class="tq-price-features">
                <li>Single product model</li>
                <li>Basic materials</li>
                <li>3 revisions</li>
                <li>5–7 days delivery</li>
                <li>.glb file</li>
              </ul>
              <a href="https://mustjab-king-lyra.hf.space/" target="_blank" rel="noopener" class="tq-btn tq-btn-primary">Order Starter</a>
            </div>

            <!-- TIER 2 (featured) -->
            <div class="tq-price-card featured">
              <div class="tq-tier-name">Pro</div>
              <div class="tq-price">PKR 2,000<small> / model</small></div>
              <div class="tq-price-desc">Detailed 3D model with PBR textures — best for e-commerce.</div>
              <ul class="tq-price-features">
                <li>Single product model</li>
                <li>PBR materials + textures</li>
                <li>5 revisions</li>
                <li>4–5 days delivery</li>
                <li>.glb + .gltf files</li>
                <li>Web-optimized</li>
              </ul>
              <a href="https://mustjab-king-lyra.hf.space/" target="_blank" rel="noopener" class="tq-btn tq-btn-primary">Order Pro</a>
            </div>

            <!-- TIER 3 -->
            <div class="tq-price-card">
              <div class="tq-tier-name">Business</div>
              <div class="tq-price">PKR 3,500<small> / model</small></div>
              <div class="tq-price-desc">Advanced model + AR — customer ghar baithe product dekhe.</div>
              <ul class="tq-price-features">
                <li>Single product model</li>
                <li>Advanced PBR + procedural textures</li>
                <li>7 revisions</li>
                <li>3–4 days delivery</li>
                <li>AR-ready (iOS + Android)</li>
                <li>Product showcase page</li>
              </ul>
              <a href="https://mustjab-king-lyra.hf.space/" target="_blank" rel="noopener" class="tq-btn tq-btn-primary">Order Business</a>
            </div>

            <!-- TIER 4 -->
            <div class="tq-price-card">
              <div class="tq-tier-name">Premium</div>
              <div class="tq-price">PKR 5,000<small> / model</small></div>
              <div class="tq-price-desc">Full 3D experience — AR, WebXR, website integration.</div>
              <ul class="tq-price-features">
                <li>Multi-angle 3D views</li>
                <li>Custom lighting setup</li>
                <li>Unlimited revisions</li>
                <li>2–3 days priority delivery</li>
                <li>AR + WebXR support</li>
                <li>Full website integration</li>
                <li>3D viewer page included</li>
              </ul>
              <a href="https://mustjab-king-lyra.hf.space/" target="_blank" rel="noopener" class="tq-btn tq-btn-primary">Order Premium</a>
            </div>

          </div>
        </section>

        <!-- SAMPLES -->
        <section class="tq-section">
          <div class="tq-head">
            <span class="tq-tag">Samples</span>
            <h2>My <em>Work</em></h2>
            <p>Yeh live samples hain — apne browser mein 3D models ghumao, zoom karo.</p>
          </div>
          <div class="tq-samples">

            <a href="/1.html" class="tq-sample">
              <div class="tq-sample-preview">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScHKMY671uZRkzhEmE96IKXVaNcDR59GK6jH93u9OgIQ&s"
                  alt="Wireless Earbuds 3D"
                  loading="lazy"
                />
              </div>
              <div class="tq-sample-body">
                <h4>Wireless Earbuds</h4>
                <p>Full PBR + AR — interactive 3D model with charging case.</p>
                <span>Open 3D View →</span>
              </div>
            </a>

            <a href="/2.html" class="tq-sample">
              <div class="tq-sample-preview">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQskuXH0BiUD5CDFqkgTYa6_-SgGAZW2_LBByx7bAv7_g&s=10"
                  alt="Leather Wallet 3D"
                  loading="lazy"
                />
              </div>
              <div class="tq-sample-body">
                <h4>Luxury Wallet</h4>
                <p>Full-grain leather detail — 3 fold states, cards, banknotes.</p>
                <span>Open 3D View →</span>
              </div>
            </a>

          </div>
        </section>

        <!-- CTA -->
        <section class="tq-section">
          <div class="tq-cta-box">
            <h2>Ready to Bring Your<br><em>Product to Life?</em></h2>
            <p>Apne product ka premium 3D model banwao — starting sirf PKR 1,000 se. Order karne ke liye neeche button dabao.</p>
            <div class="tq-actions">
              <a href="https://mustjab-king-lyra.hf.space/" target="_blank" rel="noopener" class="tq-btn tq-btn-primary">Visit My Store →</a>
              <a href="https://mustjab-king-lyra.hf.space/" target="_blank" rel="noopener" class="tq-btn tq-btn-ghost">Contact Me</a>
            </div>
          </div>
        </section>

        <footer class="tq-footer">
          © 2026 <b>@taqi</b> — 3D Model Studio · Powered by M.STORE
        </footer>

      </div>
    </div>
  `;

  /* ---------- 4. Smooth scroll for internal links ---------- */
  root.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = root.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  console.log('[Taqi Channel] Loaded successfully');
})();
