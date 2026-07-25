// src/main.js – core logic
(function() {
  // DOM refs
  const label = document.getElementById('autoJbLabel');
  const checkbox = document.getElementById('autoJbInput');
  const jeilbrekBtn = document.getElementById('jeilbrek');
  const UAElement = document.getElementById('UA');
  const consoleEl = document.getElementById('console');

  // exploit selection
  const netctrlRadio = document.getElementById('netctrl-exploit');
  const lapseRadio = document.getElementById('lapse-exploit');
  const kexForm = document.getElementById('kernel-options');

  // state
  let timerId = null;
  let exploitChain = localStorage.getItem('exploitChain') || 'lapse';
  const storedAutoJb = localStorage.getItem('autoJb');
  let autoJbValue = storedAutoJb !== null ? storedAutoJb === 'true' : true;

  // ----- user agent -----
  if (UAElement) {
    UAElement.textContent += ' ' + navigator.userAgent;
  }

  // ----- kernel exploit radio sync -----
  // if (exploitChain === 'netctrl') {
  //   netctrlRadio.checked = true;
  // } else {
  //   lapseRadio.checked = true;
  // }

  if (kexForm) {
    kexForm.addEventListener('change', function(e) {
      if (e.target && e.target.value) {
        exploitChain = e.target.value;
        localStorage.setItem('exploitChain', exploitChain);
      }
    });
  }

  // ----- auto jailbreak checkbox -----
  // checkbox.checked = autoJbValue;

  // ----- stop interval helper -----
  // function stopInterval() {
  //   if (timerId !== null) {
  //     clearInterval(timerId);
  //     timerId = null;
  //   }
  //   if (label) label.textContent = 'Auto Jailbreak';
  // }

  // ----- countdown -----
  // function jailbreakCountdown() {
  //   stopInterval();
  //   let countdown = 5;
  //   if (label) label.textContent = `Auto Jailbreaking in: ${countdown}`;

  //   timerId = setInterval(() => {
  //     countdown--;
  //     if (label) label.textContent = `Auto Jailbreaking in: ${countdown}`;

  //     if (countdown < 0) {
  //       clearInterval(timerId);
  //       timerId = null;
  //       if (label) label.textContent = 'Executing';
  //       jeilbrekBtn.disabled = true;
  //       doJb(); // defined in script.js
  //     }
  //   }, 1000);
  // }

  // ----- checkbox change -----
  // checkbox.addEventListener('change', function() {
  //   const checked = checkbox.checked;
  //   localStorage.setItem('autoJb', checked);
  //   if (checked && !jeilbrekBtn.disabled) {
  //     jailbreakCountdown();
  //   } else {
  //     stopInterval();
  //   }
  // });

  // ----- manual jeilbrek -----
  // jeilbrekBtn.addEventListener('click', function() {
  //   jeilbrekBtn.disabled = true;
  //   stopInterval();
  //   doJb(); // from script.js
  // });

  // ----- expose helpers to global for script.js -----
  window.__jb = {
    // stopInterval,
    // jailbreakCountdown,
    jeilbrekBtn,
    checkbox,
    label,
    consoleEl,
    exploitChain: () => exploitChain,
  };

  // ----- auto start if needed -----
  // if (autoJbValue && !jeilbrekBtn.disabled) {
  //   jailbreakCountdown();
  // }

  doJb()

  // ----- cache progress (as in original) -----
  function cacheProgress(e) {
    var Percent = (Math.round(e.loaded / e.total * 100));
    document.title = "Caching: " + Percent + "%";
  }

  function displayCacheProgress() {
    setTimeout(function () {
      document.title = "\u2713";
    }, 1000);
    setTimeout(function () {
      document.title = "CSSFontFace exploit";
    }, 3000);
  }

  if (window.applicationCache) {
    window.applicationCache.addEventListener("progress", cacheProgress, false);
    window.applicationCache.oncached = function (e) { displayCacheProgress(); };
    window.applicationCache.onupdateready = function (e) { displayCacheProgress(); };
  }
})();